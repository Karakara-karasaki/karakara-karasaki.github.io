(()=>{
 const el=id=>document.getElementById(id),lab=el('zoo'),t=el('turtle');
 const spins=[1,1,1,-1,-1,-1,1,1,-1];
 const ctx=t.querySelector('canvas').getContext('2d');
 function draw(step,hiding){
  ctx.clearRect(0,0,23,14);
  function box(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
  const edge='#254034',skin='#9ebf5f';
  if(!hiding){
   box(1,8,5,2,edge);box(15,7,5,3,edge);box(17,4,5,5,edge);box(18,5,4,3,skin);box(20,5,1,1,'#101c1a');
   for(let x of [5+step,13-step]){box(x,10,3,3,edge);box(x,11,2,1,skin)}
  }
  for(let i=0;i<4;i++){box(9-i*2,2+i*2,3+i*4,3,edge);box(10-i*2,3+i*2,1+i*4,2,'#4c8855')}
  box(4,9,13,2,edge);box(5,9,11,1,'#f0c967');box(9,5,3,2,'#97bc55');box(6,7,2,1,skin);box(13,7,2,1,skin)
 }
 let timer,hiddenUntil=0;
 function walk(){
  clearInterval(timer);document.querySelectorAll(".spinprint").forEach(m=>m.remove());t.hidden=false;hiddenUntil=0;
  let x=8,i=0;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function tick(){
   const hiding=Date.now()<hiddenUntil;
   draw(still?0:i%2,hiding);t.style.left=x+'px';
   if(hiding||document.hidden||lab.open||el('album').open)return;
   if(!still&&i%6===0){
    const mark=document.createElement('span');mark.className='spinprint';mark.setAttribute('aria-hidden','true');
    mark.textContent=spins[(i/6)%spins.length]>0?'↑':'↓';mark.style.left=x+'px';document.body.append(mark)
   }
   i++;if(!still)x+=4;
   if(x>innerWidth-54||still&&i>90){clearInterval(timer);t.hidden=true}
  }
  tick();timer=setInterval(tick,150)
 }
 t.onclick=()=>{hiddenUntil=Date.now()+1900;draw(0,true)};
 el('summon').onclick=()=>{lab.close();walk()};
 if(Math.random()<0.12)setTimeout(()=>{if(t.hidden)walk()},4200)
})();
