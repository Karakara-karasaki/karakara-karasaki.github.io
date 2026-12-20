(()=>{
const el=id=>document.getElementById('ku-'+id),page=document.getElementById('omikuji');
const data=JSON.parse(el('data').textContent);
const jp='研究 学問 仕事 待人 失物 恋愛 健康 旅行 ラッキー演算子 ラッキー物理量'.split(' ');
const en=['Research','Study','Work','Someone awaited','Lost things','Love','Health','Travel','Lucky operator','Lucky physical quantity'];
const ranks=[[15,'大大吉','Exceptional blessing'],[10,'大吉','Great blessing'],[6,'中吉','Moderate blessing'],[3,'小吉','Small blessing'],[1,'吉','Blessing'],[0,'平','Balance'],[-4,'末吉','Future blessing'],[-9,'凶','Misfortune'],[-14,'大凶','Great misfortune'],[-20,'大大凶','Exceptional misfortune']];
const kan=n=>n<10?'〇一二三四五六七八九'[n]:n>=100?(n<200?'':kan(2))+'百'+(n%100?kan(n%100):''):(n<20?'':kan(Math.floor(n/10)))+'十'+(n%10?kan(n%10):'');
const pick=a=>a[Math.floor(Math.random()*a.length)];
let english=false,drawn;
function draw(){
 const scores=Array.from({length:8},()=>pick([-2,-1,0,1,2]));
 const bits=scores.map(s=>s===0?pick([0,1]):Number(s>0));
 const total=scores.reduce((a,s,i)=>a+s*(i<2?2:1),0);
 const lines=jp.map((name,i)=>pick(data.filter(r=>r['欄']===name&&(i>=8||Number(r['点'])===scores[i]))));
 drawn={scores,bits,total,lines,num:parseInt(bits.join(''),2)+1};
 el('back').open=false;
 render();
}
function render(){
 const e=english;
 el('count').textContent=e?'There are 45,642,864,960,000 possible combinations.':'御籤の文面は全部で45,642,864,960,000通り。';
 page.lang=e?'en':'ja';
 el('lang').textContent=e?'日本語':'English';
 page.querySelector('h1').textContent=e?'Academic Omikuji':'学問御籤';
 el('draw').textContent=drawn?(e?'Draw again':'もう一度引く'):(e?'Draw a fortune':'御籤を引く');
 if(!drawn)return;
 const {scores,bits,total,lines,num}=drawn;
 const rank=ranks.find(r=>total>=r[0])[e?2:1];
 const out=el('result'),h=document.createElement('h2');
 const number=document.createElement('span'),fortune=document.createElement('strong');
 number.textContent=e?'No. '+num:'第'+kan(num)+'番';
 fortune.textContent=rank;
 h.append(number,' ',fortune);
 out.replaceChildren(h);
 let list;
 lines.forEach((r,i)=>{
  if(!i||i===8){list=document.createElement('dl');out.append(list)}
  const dt=document.createElement('dt'),dd=document.createElement('dd');
  dt.textContent=(e?en:jp)[i];dd.textContent=r[e?'English':'日本語'];list.append(dt,dd)
 });
 el('back').hidden=false;
 const back=el('back').querySelector('div');back.replaceChildren();
 for(const value of [scores.map(s=>s>0?'+'+s:s).join('　'),bits.map(b=>b?'↑':'↓').join('　'),bits.join('')+'₂ + 1 = '+num+'　 (1/256)',(e?'Weighted score':'総合点')+' = '+total,e?'Each score from −2 to +2 is equally likely. Research and study count twice. Zero spins point either way with equal probability.':'各欄は −2 から +2 まで等確率。研究と学問は二倍。正を ↑、負を ↓ とし、零のときは半々で決める。↑ を 1、↓ を 0 と読む。']){
 const p=document.createElement('p');p.textContent=value;back.append(p)}
}
el('lang').onclick=()=>{english=!english;render()};
el('draw').onclick=draw;
})();
