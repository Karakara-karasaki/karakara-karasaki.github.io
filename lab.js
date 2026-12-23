// Keep the original text nodes, including mixed kana, intact across mode changes.
const kanaMode=(()=>{
 const original=new WeakMap();
 let enabled=false;
 function convert(node){
  if(node.nodeType!==3||!node.parentElement||node.parentElement.closest('script,style,code,textarea,svg'))return;
  const saved=original.get(node);
  const text=saved && saved.rendered===node.data?saved.text:node.data;
  if(!/[ぁ-ゖゝゞ]/.test(text))return;
  const rendered=enabled?text.replace(/[ぁ-ゖゝゞ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)):text;
  if(!enabled)original.delete(node);
  else original.set(node,{text,rendered});
  if(node.data!==rendered)node.data=rendered;
 }
 function scan(root){
  if(root.nodeType===3)return convert(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())convert(walker.currentNode);
 }
 const observer=new MutationObserver(records=>{
  observer.disconnect();
  for(const r of records){
   if(r.type==='characterData')convert(r.target);
   else r.addedNodes.forEach(scan);
  }
  watch();
 });
 function watch(){
  if(enabled)observer.observe(document.body,{subtree:true,childList:true,characterData:true});
 }
 return (next=!enabled)=>{
  observer.disconnect();
  enabled=next;
  scan(document.body);watch();
 };
})();

const ising=(()=>{
 const L=96,N=L*L,Tc=2/Math.log(1+Math.SQRT2);
 const spins=new Int8Array(N);
 const neighbors=new Int32Array(4*N);
 let timer=null,paused=false,periodic=true,block=1,T=Tc,h=0,history=[],rewind=false;
 let panel,canvas,ctx;
 const get=id=>document.getElementById('ising-'+id);
 function boundary(){
  for(let i=0;i<N;i++){
   const x=i%L,y=Math.floor(i/L);
   neighbors.set([x?i-1:periodic?i+L-1:-1,x<L-1?i+1:periodic?i-L+1:-1,
    y?i-L:periodic?i+N-L:-1,y<L-1?i+L:periodic?i-N+L:-1],4*i);
  }
 }
 function sweep(){
  for(let k=0;k<N;k++){
   const i=Math.floor(Math.random()*N),j=i*4;
   const sum=(spins[neighbors[j]]||0)+(spins[neighbors[j+1]]||0)+
    (spins[neighbors[j+2]]||0)+(spins[neighbors[j+3]]||0);
   const delta=2*spins[i]*(sum+h);
   if(delta<=0||Math.random()<Math.exp(-delta/T))spins[i]*=-1;
  }
 }
 function render(){
  let M=0,E=0;
  for(let i=0;i<N;i++){
   M+=spins[i];
   E-=spins[i]*((spins[neighbors[4*i+1]]||0)+(spins[neighbors[4*i+3]]||0)+h);
  }
  const size=L/block;
  if(canvas.width!==size)canvas.width=canvas.height=size;
  const pixels=ctx.createImageData(size,size);
  for(let y=0,p=0;y<L;y+=block)for(let x=0;x<L;x+=block){
   let sum=0;
   for(let dy=0;dy<block;dy++)for(let dx=0;dx<block;dx++)sum+=spins[(y+dy)*L+x+dx];
   const up=(sum||spins[y*L+x])>0;
   pixels.data[p++]=up?14:190; pixels.data[p++]=up?144:66;
   pixels.data[p++]=up?144:120; pixels.data[p++]=255;
  }
  ctx.putImageData(pixels,0,0);
  get('m').textContent=(M/N).toFixed(3);
  get('e').textContent=(E/N).toFixed(3);
  get('state').textContent=(rewind?'巻き戻し · ':'')+(periodic?'PBC':'OBC')+' · '+size+' × '+size+(block>1?' (RG)':'');
  get('pause').textContent=paused?'再開':'停止';
  get('tval').textContent=T.toFixed(3);
  get('hval').textContent=h.toFixed(2);
 }
 function tick(){
  if(paused||document.hidden||document.querySelector('dialog[open]'))return;
  if(rewind){
   if(history.length)spins.set(history.pop());
   if(!history.length){rewind=false;paused=true}
  }else{
   if(history.length>=160)history.shift();
   history.push(spins.slice());
   for(let n=0;n<5;n++)sweep();
  }
  render();
 }
 function setup(){
  document.body.insertAdjacentHTML('beforeend',`
  <canvas id="ising-field" aria-hidden="true"></canvas>
  <aside id="ising-panel" lang="ja" aria-label="二次元Ising模型">
   <button id="ising-close" aria-label="Ising模型を閉じる">×</button>
   <details open><summary>Ising <small id="ising-state"></small></summary>
   <div class="ising-read"><span>m <b id="ising-m"></b></span><span>E / NJ <b id="ising-e"></b></span></div>
   <label><span>温度 k<sub>B</sub>T/J</span> <input id="ising-temp" type="range" min="0" max="6" step=".001"><output id="ising-tval"></output></label>
   <label>外場 h/J <input id="ising-fieldH" type="range" min="-2" max="2" step=".01"><output id="ising-hval"></output></label>
   <div class="ising-buttons">
   <button data-cmd="critical">臨界点</button><button data-cmd="ssb">低温</button><button id="ising-pause" data-cmd="pause">停止</button>
   <button data-cmd="ordered">整列</button><button data-cmd="random">ランダム</button><button data-boundary data-cmd="pbc">境界切替</button>
   </div>
   <div class="ising-legend">↑ 青緑　↓ 桃色　·　96² spins</div>
   <details><summary>操作と計算方法</summary>
   X 反転 ／ RG 多数決表示 ／ T 巻き戻し<br>
   PBC・OBC 周期・開放境界 ／ SSB 低温<br>
   強磁性正方格子のMetropolis法。1コマ5掃引。臨界点は無限系・外場ゼロの値。RGで同数なら左上を採用。数値は元の格子の瞬時値。
   </details></details></aside>`);
  panel=get('panel');canvas=get('field');ctx=canvas.getContext('2d');
  get('close').onclick=close;
  panel.querySelectorAll('[data-cmd]').forEach(b=>b.onclick=()=>command(b.dataset.cmd));
  get('temp').oninput=get('fieldH').oninput=()=>{
   T=Number(get('temp').value);h=Number(get('fieldH').value);
   rewind=false;history=[];render();
  };
 }
 function close(){
  clearInterval(timer);timer=null;history=[];
  panel?.remove();canvas?.remove();panel=canvas=ctx=null;
 }
 function command(key){
  if(key==='ising'){
   if(panel){close();return}
   setup();periodic=true;boundary();block=1;T=Tc;h=0;
   paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
   timer=setInterval(tick,75);key='random';
  }
  if(!panel)return;
  if(key==='escape'){close();return}
  if(key==='pause')paused=!paused;
  else if(key==='rg')block=block===16?1:block*2;
  else if(key==='t'){
   rewind=!rewind&&history.length>0;
   if(rewind)paused=false;
  }else{
   history=[];rewind=false;
   if(key==='x')for(let i=0;i<N;i++)spins[i]*=-1;
   if(key==='ordered')spins.fill(1);
   if(key==='random')for(let i=0;i<N;i++)spins[i]=Math.random()<.5?1:-1;
   if(key==='critical'||key==='ssb'){T=key==='ssb'?1.4:Tc;h=0}
   if(key==='pbc'||key==='obc'){periodic=key==='pbc';boundary()}
  }
  get('temp').value=T;get('fieldH').value=h;
  panel.querySelector('[data-boundary]').dataset.cmd=periodic?'obc':'pbc';
  render();
 }
 return {command,get active(){return !!panel}};
})();

function pageTitle(label){
 document.title=document.body.classList.contains('ir')?label:'Taiyo Karasaki — '+label;
}
function setIR(on){
 document.body.classList.toggle('ir',on);
 pageTitle(document.querySelector('nav a[aria-current]')?.textContent||'Home');
}

const breakSymmetry=(()=>{
 let timer,control;
 function reset(){
  clearTimeout(timer);delete document.body.dataset.ssb;control?.remove();
 }
 function choose(){
  reset();
  const body=document.body;
  body.dataset.ssb='center';
  control=document.createElement('button');
  control.id='restore-symmetry';control.textContent='SSB　↔　×';
  control.title='中央に戻す';control.onclick=reset;
  body.append(control);
  timer=setTimeout(()=>{
   const left=Math.random()<.5;
   body.dataset.ssb=left?'left':'right';
   control.textContent=left?'SSB　←　×':'SSB　→　×';
  },300);
 }
 return {choose,reset};
})();
