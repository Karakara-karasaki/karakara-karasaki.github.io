(()=>{
const translations = {
  "2025年5月24日": "May 24, 2025",
  "スピンってなんだろう？": "What Is Spin?",
  "五月祭・Physics Lab. 2025": "May Festival · Physics Lab. 2025",
  "東京大学 小柴ホール": "Koshiba Hall, The University of Tokyo",
  "プログラム": "Program",
  "講演資料（PDF）": "Slides (PDF, Japanese)",
  "2025年6月8日": "June 8, 2025 ·",
  "駒場理数": "Komaba Risuu",
  "でも講演": " (repeat talk)",
  "2024年12月21日": "December 21, 2024",
  "ゲージ理論入門": "Introduction to Gauge Theory",
  "AdS/CFT 的幸福術": "Happiness through AdS/CFT",
  "対称性とLie代数": "Symmetry and Lie Algebras",
  "超流動ヘリウムと量子性": "Superfluid Helium and Quantum Mechanics",
  "勉強日記": "Study Journal",
  "普通の日記": "Everyday Journal",
  "2026年12月20日": "December 20, 2026",
  "豚汁標準模型入門": "An Introduction to the Standard Model of Pork Miso Soup",
  "およげ！くりこみぐん": "Swim, Renormalization Group!",
  "超 絶対絶命 でんぢゃらSUSYさん": "Dangerous SUSY in Dire Straits",
  "虫と生き物": "Insects and Wildlife",
  "（4枚）": "(4 photos)",
  "釣り": "Fishing",
  "（3枚）": "(3 photos)",
  "料理": "Cooking",
  "（6枚）": "(6 photos)",
  "おいしいもの": "Good Food",
  "学園祭と合宿": "Festivals and Retreats",
  "（5枚）": "(5 photos)",
  "日常": "Everyday Life",
  "カラカラチャンネル": "Karakara Channel",
  "北沢": "Kitazawa",
  "更新履歴": "Site Updates",
  "論文コメントはまだありません。": "No paper comments yet.",
  "論文と勉強ノートの構成を整理しました。": "I reorganized the papers and study notes.",
  "ZOOに隠しコマンドをまとめました。カメもここから呼べます。": "ZOO now lists all the hidden commands. You can summon the turtle there, too.",
  "ページ全体にも物理の隠しキーを追加。カメの足跡が残るようになりました。": "I added physics shortcuts across the site. The turtle now leaves footprints.",
  "小さなカメと、9個のスピンで遊べる実験室を追加。": "I added a little turtle and a lab where you can play with nine spins.",
  "写真付きの日記を作りました。": "I started a photo diary.",
  "隠しコマンドとカメの呼び出し": "Hidden commands and turtle controls",
  "学問御籤": "Academic Omikuji",
  "御籤を引く": "Draw a fortune",
  "御籤の文面は全部で45,642,864,960,000通り。": "There are 45,642,864,960,000 possible combinations.",
  "まだ記事はありません。": "No entries yet.",
  "ホームページに隠しコマンドをつけた。生まれた年の数字を順番に打つと、メニューの「Home」が「玄関」に、「Notes」が「お勉強部屋」に変わる。": "I added a secret command to the site. Type the year I was born and the menu takes you back to the early days of the web.",
  "ちなみに、玄関を開けて最初に出てくる写真は、剣道のときもあればチャーハンのときもある。": "The first photo you see on the homepage might be me practicing kendo. Or it might be fried rice.",
  "剣道の稽古": "Kendo practice",
  "チャーハン": "Fried rice",
  "カブトムシ@駒場キャンパスコミニティプラザ前": "Japanese rhinoceros beetle outside the Community Plaza, Komaba Campus",
  "コーカサスオオカブト@マレーシア": "Caucasus beetle in Malaysia",
  "十五十六郎池": "十五十六郎池 (Pond)",
  "亀を捕獲@一二郎池": "Catching a turtle at Ichijiro Pond",
  "ヘビ": "Snake",
  "← 写真一覧": "← Photo albums",
  "釣り →": "Fishing →",
  "ワカサギ釣り@山中湖": "Smelt fishing at Lake Yamanaka",
  "ブルーギル@三四郎池": "Bluegill at Sanshiro Pond",
  "駒場のヌシ": "The guardian of Komaba",
  "料理 →": "Cooking →",
  "チャーハンの乱、海老の陣": "The Fried Rice Wars, shrimp edition",
  "カラカラダークモード": "Karakara dark mode",
  "カラカライス": "Karakara rice",
  "相棒": "My trusty wok",
  "チャーハンの乱": "The Fried Rice Wars",
  "YouTubeでチャンネルを見る ↗": "Watch on YouTube ↗",
  "おいしいもの →": "Good Food →",
  "ムスカン": "Muskan",
  "とうもろこうし": "Corn",
  "ザリガニ多体系": "A many-body system of crayfish",
  "グラビ豚汁": "Graviton-jiru",
  "学園祭と合宿 →": "Festivals and Retreats →",
  "真面目な一面": "My serious side",
  "正装で登壇": "On stage in formal attire",
  "駒場理数の豚汁探検隊": "The Komaba Risuu pork soup expedition",
  "駒場理数合宿@東大山中寮": "Komaba Risuu retreat at UTokyo’s Yamanaka Lodge",
  "@駒場理数合宿": "At the Komaba Risuu retreat",
  "日常 →": "Everyday Life →",
  "修行の成果を見せる時": "Time to put my training to the test",
  "笑顔": "A smile",
  "雪像": "Snow sculpture",
  "トーラス上でのKT変換": "The KT transformation on a torus",
  "唐崎 太陽": "",
  "Joint presentation with 水上徳啓 · 12 Feb 2025 · Program (PDF)": "Joint presentation with Mizukami (水上徳啓) · 12 Feb 2025 · Program (PDF)",
  "分子モーターキネシンの移動速度に関する謎": "The puzzle of kinesin’s walking speed",
  "チェレンコフ放射": "Cherenkov radiation",
  "東京大学 教養学部 統合自然科学科": "",
  "別の写真を見る": "Show another photo",
  "駒場理数サークル": "Komaba Risuu",
  "物理の": "Try my physics-themed ",
  "を作りました。八つのスピンで、第一番から第二百五十六番まで。何度でも引けます。": ". Eight spins pick a number from 1 to 256. Draw as often as you like.",
  "タブごとの累計訪問回数": "Total visits, counted once per tab",
  "あなたは": "You are visitor no.",
  "人目の訪問者です": " ",
  "☆ 管理人の生まれ年、2004年のホームページ風 ☆": "☆ A homepage in the style of 2004, the year I was born ☆",
  "閉じる": "Close",
  "カメを呼ぶ": "Summon the turtle",
  "隠しコマンド": "Hidden commands",
  "項目を押すか、英数キーを順に入力してください。": "Click a command or type its keys in sequence.",
  "でこの一覧を開きます。表示中の Esc は一覧を閉じます。": "opens this list. Press Esc to close it.",
  "カメをつつく": "Tap the turtle",
  "を作りました。1から2": ". Numbers range from 1 to 2",
  "＝256番まで。何度でも引けます。": " = 256. Draw as often as you like.",
  "クリックで別の写真": "Click for another photo",
  "名前・所属・連絡先の表示を切り替える": "Toggle name, affiliation and contact details",
  "名前・所属・連絡先を再表示する": "Show personal details",
  "配置が左右どちらかに偏る": "Shift the layout to the left or right",
  "二次元Ising模型を起動・終了": "Toggle the 2D Ising model",
  "超対称性パートナーを探す・漫画を読む": "Find a superpartner or read the comic (Japanese)",
  "ひらがなをカタカナに変換・もう一度で復元": "Toggle hiragana and katakana in Japanese mode",
  "双対変換　昼と夜を切り替える": "Duality · Switch between day and night",
  "Kennedy–Tasaki変換　黒板モードに切り替える": "Kennedy–Tasaki transformation · Blackboard mode",
  "昔のホームページに切り替える": "Switch to a 2004-style homepage",
  "スピン反転　写真以外の配色を反転する": "Spin flip · Invert colors except in photos",
  "時間反転　研究・経歴・日記などの並びを逆にする": "Time reversal · Reverse the order of entries",
  "くりこみ群変換　画面を粗視化する（2 → 4 → 8 → 16 → 元通り）": "Coarse-grain the display (2 → 4 → 8 → 16 → reset)",
  "カメが画面を歩く": "Let the turtle walk across the screen",
  "写真一覧を開いてトップの写真を選ぶ": "Choose a homepage photo",
  "テーマと表示を元に戻し、足跡を消す": "Reset the display and clear footprints",
  "この一覧を開く": "Show this list",
  "再開": "Resume",
  "停止": "Pause",
  "二次元Ising模型": "2D Ising model",
  "Ising模型を閉じる": "Close the Ising model",
  "温度 k": "Temperature k",
  "外場 h/J": "Field h/J",
  "臨界点": "Critical point",
  "低温": "Cool",
  "整列": "Order",
  "ランダム": "Randomize",
  "境界切替": "Boundary",
  "↑ 青緑　↓ 桃色　·　96² spins": "↑ Teal  ↓ Pink · 96² spins",
  "操作と計算方法": "Controls and method",
  "X 反転 ／ RG 多数決表示 ／ T 巻き戻し": "X flip / RG majority rule / T rewind",
  "PBC・OBC 周期・開放境界 ／ SSB 低温": "PBC periodic / OBC open / SSB low temperature",
  "強磁性正方格子のMetropolis法。1コマ5掃引。臨界点は無限系・外場ゼロの値。RGで同数なら左上を採用。数値は元の格子の瞬時値。": "Metropolis updates on a ferromagnetic square lattice, five sweeps per frame. The critical point assumes an infinite lattice at zero field. The upper-left spin breaks RG ties. Values are instantaneous measurements on the original lattice.",
  "中央に戻す": "Recenter",
  "でんぢゃらSUSYさんを読む": "Read Dangerous SUSY (Japanese)",
  "でんぢゃらSUSYさん": "Dangerous SUSY",
  "漫画の拡大・縮小": "Zoom comic",
  "閉じる ×": "Close ×",
  "← 前": "← Previous",
  "次 →": "Next →",
  "原文 ↗": "Original ↗",
  "表紙": "Cover",
  "漫画を読む": "Read comic (Japanese)",
  "終了 ×": "Exit ×",
  "ワシの超対称性パートナーはどこじゃ〜！": "Where’s my superpartner?!",
  "このエネルギーでは見つからんようじゃ……": "Looks like I can’t find one at this energy…"
};
const button=document.getElementById('language');
const saved=new WeakMap();
function translate(value){
 const key=value.trim();
 if(Object.hasOwn(translations,key))return value.replace(key,()=>translations[key]);
 if(key.endsWith('クリックで別の写真'))return key.split('　·　').map(translate).join(' · ');
 return value.replace(/^第(\d+)話 \/ 全5話$/,'Episode $1 of 5')
  .replace('巻き戻し · ','Rewind · ').replace(/ の相棒$/,' partner');
}
function localize(node,key,value,write){
 const record=saved.get(node)||{};
 const original=record[key]?.output===value?record[key].input:value;
 const output=key==='lang'?'en':translate(original);
 if(original!==output){
  record[key]={input:original,output};saved.set(node,record);
 }else delete record[key];
 if(value!==output)write(output);
}
function scan(node){
 if(node.nodeType===3){
  localize(node,'text',node.data,v=>node.data=v);
  return;
 }
 if(node.nodeType!==1||node.matches('script,style,#language,#omikuji,#strip'))return;
 for(const attr of ['alt','aria-label','title','lang']){
  const v=node.getAttribute(attr);
  if(v && (attr!=='lang'||v==='ja'))localize(node,attr,v,x=>node.setAttribute(attr,x));
 }
 node.childNodes.forEach(scan);
}
const observer=new MutationObserver(records=>{
 for(const r of records){
  if(r.target.parentElement?.closest('#omikuji,#language,#strip,script')||r.target.closest?.('#omikuji,#language,#strip,script'))continue;
  if(r.type==='childList')r.addedNodes.forEach(scan);
  else scan(r.target);
 }
});
function apply(on){
 observer.disconnect();
 kanaMode(false);
 document.body.classList.toggle('english',on);
 button.textContent=on?'日本語':'English';
 button.lang=on?'ja':'en';
 translateMenu(document.body.dataset.mode==='retro');
 if(on){
  scan(document.body);
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','title','aria-label']});
 }else{
  function restore(node){
   for(const [key,{input,output}] of Object.entries(saved.get(node)||{})){
    if(key==='text'){if(node.data===output)node.data=input}
    else if(node.getAttribute(key)===output)node.setAttribute(key,input);
   }
   saved.delete(node);
   node.childNodes.forEach(restore);
  }
  restore(document.body);
 }
 document.dispatchEvent(new CustomEvent('site-language',{detail:on}));
}
button.onclick=()=>{
 const on=!document.body.classList.contains('english');
 apply(on);
 try{localStorage.setItem('site-language',on?'en':'ja')}catch{}
};
let preferred;
try{preferred=localStorage.getItem('site-language')}catch{}
if(preferred==='en')apply(true);
})();
