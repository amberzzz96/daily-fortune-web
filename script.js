// ===== 題庫（10 題） =====
const QUESTIONS = [
  { q:"遇到全新的機會，你通常會：",
    options:[
      {text:"先觀望，找時機", key:"observer"},
      {text:"小試一下水溫",   key:"explorer"},
      {text:"直接推進行動",   key:"driver"},
      {text:"拉上夥伴一起",   key:"connector"}
    ]},
  { q:"你對時間的感覺比較像：",
    options:[
      {text:"鎖定重點，效率至上", key:"driver"},
      {text:"彈性安排，順其自然", key:"observer"},
      {text:"行程滿檔也能應付",  key:"connector"},
      {text:"看靈感來了就動",    key:"explorer"}
    ]},
  { q:"收到他人回饋時，你更在意：",
    options:[
      {text:"整體方向有沒有對", key:"driver"},
      {text:"彼此是否理解到位", key:"connector"},
      {text:"我內在的感受",     key:"observer"},
      {text:"能不能激發新點子", key:"explorer"}
    ]},
  { q:"今天的你更想成為：",
    options:[
      {text:"把事情推進的人", key:"driver"},
      {text:"把人連起來的人", key:"connector"},
      {text:"把細節理清的人", key:"observer"},
      {text:"把靈感打開的人", key:"explorer"}
    ]},
  { q:"當事情很多時，你會：",
    options:[
      {text:"先清單化逐一完成", key:"observer"},
      {text:"優先最有影響力的事", key:"driver"},
      {text:"先找夥伴分工", key:"connector"},
      {text:"先做最有感覺的", key:"explorer"}
    ]},
  { q:"在團隊裡你常被需要因為：",
    options:[
      {text:"我能穩住節奏", key:"observer"},
      {text:"我把氣氛串起來", key:"connector"},
      {text:"我敢拍板執行", key:"driver"},
      {text:"我提供新鮮視角", key:"explorer"}
    ]},
  { q:"你比較常：",
    options:[
      {text:"思考多一點", key:"observer"},
      {text:"行動快一點", key:"driver"},
      {text:"交流多一點", key:"connector"},
      {text:"嘗試廣一點", key:"explorer"}
    ]},
  { q:"對於變動，你：",
    options:[
      {text:"先穩住自己", key:"observer"},
      {text:"找人一起面對", key:"connector"},
      {text:"設定新目標", key:"driver"},
      {text:"把它當靈感", key:"explorer"}
    ]},
  { q:"今天最需要的提醒是：",
    options:[
      {text:"別急，節奏自會到位", key:"observer"},
      {text:"先說清楚再出發", key:"connector"},
      {text:"別忘了歇口氣", key:"driver"},
      {text:"把點子落在紙上", key:"explorer"}
    ]},
  { q:"你更喜歡的回饋方式：",
    options:[
      {text:"安靜對話", key:"observer"},
      {text:"開放討論", key:"connector"},
      {text:"直接明確", key:"driver"},
      {text:"啟發靈感", key:"explorer"}
    ]}
];

// ===== 四種輪廓 =====
const ARCH = {
  observer:{ title:"沉著校準型", hook:"在需要專注與穩定時，你能自然聚焦在真正重要的事。" },
  connector:{ title:"連結擴散型", hook:"你擅長把人與資源串起來，讓分散的能量變得順流。" },
  driver:{ title:"推進決策型", hook:"你能明確設定方向，並把複雜簡化成可以行動的步驟。" },
  explorer:{ title:"靈感開拓型", hook:"你對新事物保有好奇，能在平常之處看見可能性。" }
};

// ===== 語料池（結果用） =====
const POOL = {
  pros: [
    "你的直覺在今天特別敏銳，能在關鍵時刻做出合適選擇。",
    "你重視被理解，也願意理解他人，對話因此更順。",
    "當你投入時，效率遠超過自己想像。",
    "你能在複雜中看到脈絡，並抓住重點。",
    "你會主動提升自己，且對細節的敏感度逐漸變高。"
  ],
  cons: [
    "有時過度在意他人看法，反而忘了自己的節奏。",
    "容易一口氣把事做完，忽略中途的休息與調整。",
    "當資訊太多時會分心，記得把清單收斂到 3 件事。",
    "偶爾想太多，讓好機會被拖延。",
    "對自己要求高，請別把短暫波動誤認為失敗。"
  ],
  advs: [
    "列一張『今天只做三件事』的清單，完成就收工。",
    "先做 20 分鐘，讓動能帶你走完剩下的路。",
    "把想法寫下來並排優先序，會更安心。",
    "安排一個小休息，用 5 分鐘深呼吸或走動。",
    "今天主動向一個人說出你的需求，事情會更順。"
  ],
  luckTips: [
    "出門前整理一下桌面，掌控感會提升。",
    "穿上讓你覺得順眼的顏色，能帶來小小好運。",
    "把手機訊息靜音 25 分鐘，專注就是幸運。",
    "對自己說聲辛苦了，接下來會更順手。"
  ],
  colors: ["銀灰","午夜藍","薄荷綠","杏桃粉","琥珀金","月光白","墨黑","霧霾藍"],
};

// ===== 狀態與 DOM =====
let idx=0, score={observer:0, connector:0, driver:0, explorer:0};
const $start=document.getElementById('screen-start');
const $quiz=document.getElementById('screen-quiz');
const $result=document.getElementById('screen-result');
const $bar=document.getElementById('bar');
const $qTitle=document.getElementById('q-title');
const $opts=document.getElementById('options');
const $badge=document.getElementById('badge');
const $headline=document.getElementById('headline');
const $subline=document.getElementById('subline');
const $pros=document.getElementById('pros');
const $cons=document.getElementById('cons');
const $advs=document.getElementById('advs');
const $luck=document.getElementById('luck');
const $userName=document.getElementById('userName');
const $flip=document.getElementById('flip');
const $btnFlip1=document.getElementById('btn-flip1');
const $btnFlip2=document.getElementById('btn-flip2');

// ===== 事件 =====
document.getElementById('btn-start').addEventListener('click', ()=>{
  idx=0; Object.keys(score).forEach(k=>score[k]=0);
  $start.style.display='none'; $result.style.display='none'; $quiz.style.display='block';
  renderQ();
});
document.getElementById('btn-retry').addEventListener('click', ()=>{
  $result.style.display='none'; $start.style.display='block';
  window.scrollTo({top:0,behavior:'smooth'});
  $flip.classList.remove('flipped');
});
document.getElementById('btn-copy').addEventListener('click', async ()=>{
  const text = toShareText();
  try{ await navigator.clipboard.writeText(text); alert('結果已複製'); } catch{ alert(text); }
});
document.getElementById('btn-flip1').addEventListener('click', ()=> $flip.classList.add('flipped'));
document.getElementById('btn-flip2').addEventListener('click', ()=> $flip.classList.remove('flipped'));

// ===== 渲染題目 =====
function renderQ(){
  const total=QUESTIONS.length;
  $bar.style.width=Math.round((idx/total)*100)+'%';

  const {q,options}=QUESTIONS[idx];
  $qTitle.textContent=`Q${idx+1}. ${q}`;
  $opts.innerHTML='';

  options.forEach(o=>{
    const btn=document.createElement('button');
    btn.className='opt';
    btn.textContent=o.text; // 不顯示末端小標籤
    btn.addEventListener('click', ()=>{ score[o.key]++; next(); });
    $opts.appendChild(btn);
  });
}
function next(){
  idx++;
  if(idx<QUESTIONS.length){ renderQ(); }
  else{ showResult(); }
}
function bestKey(){
  const order=["observer","connector","driver","explorer"];
  let best=order[0];
  order.forEach(k=>{ if(score[k]>score[best]) best=k; });
  return best;
}

// ===== 顯示結果 =====
function showResult(){
  $quiz.style.display='none';
  const key=bestKey();
  const arch=ARCH[key];
  const name=($userName.value||"今天的你").trim();

  $badge.style.background="#f0f0f0";
  $headline.textContent=`${name}｜${arch.title}`;
  $subline.textContent=arch.hook;

  $pros.innerHTML = pickN(POOL.pros,2).map(t=>`<div>${t}</div>`).join('');
  $cons.innerHTML = pickN(POOL.cons,2).map(t=>`<div>${t}</div>`).join('');
  $advs.innerHTML = pickN(POOL.advs,2).map(t=>`<div>${t}</div>`).join('');

  const luckyNum = Math.floor(Math.random()*9)+1;
  const luckyCol = POOL.colors[Math.floor(Math.random()*POOL.colors.length)];
  const tip      = POOL.luckTips[Math.floor(Math.random()*POOL.luckTips.length)];
  $luck.innerHTML = `<div>幸運色：${luckyCol}</div><div>幸運數字：${luckyNum}</div><div>${tip}</div>`;

  $result.style.display='block';
  $bar.style.width='100%';
}

function pickN(arr,n){
  const pool=[...arr], out=[];
  for(let i=0;i<n && pool.length;i++){
    const r=Math.floor(Math.random()*pool.length);
    out.push(pool.splice(r,1)[0]);
  }
  return out;
}

function toShareText(){
  const title=$headline.textContent.trim();
  const sub=$subline.textContent.trim();
  const pros=[...document.querySelectorAll('#pros div')].map(x=>x.textContent);
  const cons=[...document.querySelectorAll('#cons div')].map(x=>x.textContent);
  const advs=[...document.querySelectorAll('#advs div')].map(x=>x.textContent);
  const luck=[...document.querySelectorAll('#luck div')].map(x=>x.textContent);
  return `${title}\n${sub}\n\n優勢能量：\n- ${pros.join("\n- ")}\n\n提醒留意：\n- ${cons.join("\n- ")}\n\n行動建議：\n- ${advs.join("\n- ")}\n\n幸運資訊：\n- ${luck.join("\n- ")}`;
}
