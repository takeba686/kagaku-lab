/* 1台で遊ぶ対戦と練習 */
Object.keys(CATS).forEach(k=>CATS[k]=new Set(CATS[k].split(" ")));
const BP=Object.keys(CATS);
function onTopic(w,p){const s=CATS[p];return s.has(w)||(w.endsWith("es")&&s.has(w.slice(0,-2)))||(w.endsWith("s")&&s.has(w.slice(0,-1)))||(w.endsWith("ies")&&s.has(w.slice(0,-3)+"y"))}
const C=["var(--p0)","var(--p1)","var(--p2)","var(--p3)"];
const $=id=>document.getElementById(id);
const h=t=>String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const ld=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
/* SEEN：この端末で正解が出た単語（くり返し出さないため）。名前は1台で遊ぶときの表示用。成績はログインした人のオンライン対戦だけを記録する */
let SEEN=new Set(ld("ep-seen",[])),NAMES=ld("ep-names",["","","",""]);
const PTS={4:[3,1,-1,-3],3:[2,0,-2],2:[1,-1]},SEATS={2:[0,3],3:[0,1,3],4:[0,1,2,3]};
const AIN=["よわい","ふつう","つよい"],AIP=[{d:[12,18],p:.5,gu:.35,w:[15,30]},{d:[6,11],p:.75,gu:.15,w:[8,18]},{d:[2,6],p:.95,gu:.03,w:[3,8]}];
const GN={spell:"スペリング",shiri:"しりとり英単語",bomb:"ボム回し"};
const GD={spell:"バラバラに並んだアルファベットから、日本語の意味に合う英単語を組み立てよう。いらない文字もまざっています。わかったら自分の角のボタンを早押し！押したら20秒以内に答えよう。お手つきは次の問題が1回休み（全員お手つきなら休みなし）。20秒だれも答えられないと次へ進みます。",
shiri:"前の単語の最後の文字で始まり、指定された最後の文字で終わる英単語を答えよう。1ターン60秒、時間切れの人は脱落で、最後の1人が勝ち。存在しない単語や固有名詞は受け付けません。",
bomb:"お題のジャンルに当てはまる英単語を答えて、爆弾を回そう。単語の文字数だけ爆弾の残り（最初は30文字）が減って、0以下にした人が爆発（♥が1つ減る）。1ターン30秒。♥がなくなったら脱落で、最後の1人が勝ち。"};
const SCR=["online","room","home","rankpg","settings","prac","setup","game","end","shiri"],TABOF={home:"home",setup:"home",end:"home",rankpg:"rankpg",prac:"prac",settings:"settings",online:"home"};
const LVS=[["kyodai","京大"],["handai","阪大"],["kyotsu","共テ"],["mix","ミックス"]],EXS=[[3,"少なめ"],[7,"ふつう"],[12,"大量"]],RDS=[[3,"3問マッチ"],[5,"5問マッチ"],[7,"7問マッチ"]];
let solo=false,aiLv=1,AI=0,aiT=null,aiTok=0,curGame="spell",mode="spell",paused=false,S={},cnt=4,lv="kyodai",pg="spell",rounds=5,extra=7,P=[],turn=0,q=[],cur,done=false,pool=[],built=[],answerer=-1,locked=new Set(),restNow=new Set(),nextRest=new Set(),qLeft=20,aLeft=20,adv=null;
const fmt=n=>(n>0?"+":"")+(Math.round(n*10)/10);
function show(id){SCR.forEach(x=>$(x).hidden=x!==id);
  const bar=id!=="game"&&id!=="shiri"&&id!=="room";$("bar").hidden=!bar;document.body.classList.toggle("hasbar",bar);
  document.querySelectorAll("#bar button").forEach(b=>b.classList.toggle("on",b.dataset.s===TABOF[id]));
  window.scrollTo(0,0);if(id!=="room"&&typeof PARTY!=="undefined")PARTY.close();$("pbtn").hidden=!(id==="game"||id==="shiri");$("pmenu").hidden=true;paused=false;clearTimeout(aiT);aiTok++;clearTimeout(adv)}
function pick(box,opts,get,set){box.innerHTML="";opts.forEach(([v,t])=>{const b=document.createElement("button");b.className="alt"+(get()==v?" sel":"");b.textContent=t;b.onclick=()=>{set(v);pick(box,opts,get,set)};box.appendChild(b)})}
function dim(){document.querySelectorAll("#names .tag").forEach((t,i)=>t.style.opacity=SEATS[cnt].includes(i)?1:.2)}
function pickCnt(){pick($("cnt"),[[2,"2人"],[3,"3人"],[4,"4人"]],()=>cnt,v=>{cnt=v;dim()})}
function renderAll(){
  $("names").innerHTML=[0,1,2,3].map(i=>`<label class="tag on" style="background:${C[i]}"><input id="n${i}" maxlength="10" autocomplete="off" placeholder="プレイヤー${i+1}" aria-label="プレイヤー${i+1}の名前" value="${h(NAMES[i]||"")}"></label>`).join("");
  dim();
}
$("names").addEventListener("input",e=>{const i=+e.target.id.slice(1);NAMES[i]=e.target.value;sv("ep-names",NAMES)});
function mkP(){return [0,1,2,3].map(i=>solo?{name:i===0?`AI（${AIN[aiLv]}）`:((window.EP&&EP.name())||"あなた"),pt:0,on:i===0||i===3,ai:i===0}:{name:$("n"+i).value.trim()||`プレイヤー${i+1}`,pt:0,on:SEATS[cnt].includes(i)})}
function mkBuzz(id){$(id).innerHTML=P.map((p,i)=>p.on?`<button class="buzz b${i}" data-p="${i}" style="background:${C[i]}"></button>`:"").join("")}
function groupsBy(seats,key){const s=seats.slice().sort((a,b)=>key(b)-key(a)),g=[];s.forEach(i=>{const l=g[g.length-1];if(l&&key(l[0])===key(i))l.push(i);else g.push([i])});return g}
/* 順位ごとの点（同じ順位は平均）。groups は上位から順の組、戻り値は {id:点} */
function points(groups){const n=groups.flat().length,tb=PTS[n],res={};if(!tb)return res;let k=0;groups.forEach(g=>{const a=g.reduce((s,_,j)=>s+tb[k+j],0)/g.length;k+=g.length;g.forEach(i=>res[i]=a)});return res}
function showEnd(groups,right){
  let place=1;
  $("rank").innerHTML=groups.map(g=>{const t=g.map(i=>`<div style="background:${C[i]}"><span>${place}位　${h(P[i].name)}</span><span>${right(i)}</span></div>`).join("");place+=g.length;return t}).join("");
  $("endnote").textContent=solo?"練習の勝敗はランキングに入りません。":"1台で遊ぶ対戦はランキングに入りません。オンライン対戦の結果が入ります。";
  show("end");
}
/* ---------- 画面遷移 ---------- */
function openSetup(g){curGame=g;solo=false;$("gtitle").textContent=GN[g];$("gdesc").textContent=GD[g];$("slot").appendChild($("pcfg"));$("spOpts").hidden=g!=="spell";$("warn").textContent="";pickCnt();dim();showLeft();show("setup")}
function showLeft(){$("left").textContent=`この端末で正解済み ${SEEN.size}語`}
function startFromSetup(){solo=false;mode=curGame;if(curGame==="spell")spStart();else shStart(curGame)}
function startPractice(){solo=true;curGame=pg;mode=pg;if(pg==="spell")spStart();else shStart(pg)}
/* ---------- スペリング ---------- */
function spStart(){
  mode="spell";P=mkP();
  const src=(lv==="mix"?[...W.kyotsu,...W.handai,...W.kyodai]:W[lv]).filter(w=>!SEEN.has(w[0]));
  if(src.length<rounds){const m=`まだ正解していない単語が${src.length}語しかありません。マッチ数を減らすか、別の難易度にするか、リセットしてください。`;(solo?$("pwarn"):$("warn")).textContent=m;return}
  q=shuffle([...src]);mkBuzz("buzzers");turn=0;nextRest=new Set();show("game");ask();
}
function ask(){
  clearTimeout(adv);cur=q[turn];done=false;answerer=-1;
  restNow=nextRest;nextRest=new Set();locked=new Set([...restNow,...[0,1,2,3].filter(i=>!P[i].on)]);qLeft=20;
  const L="abcdefghijklmnopqrstuvwxyz";
  pool=shuffle([...cur[0].toLowerCase()].concat(Array.from({length:extra},()=>L[Math.random()*26|0])));
  built=[];$("jp").textContent=cur[1];$("len").textContent=`${cur[0].length}文字`;
  $("who").textContent=`第${turn+1}問（${rounds}問マッチ）　わかったら角のボタンを押そう`;
  $("msg").textContent="";draw();bz();aiSched();
}
function aiSched(){clearTimeout(aiT);if(!solo||done||paused)return;const a=AIP[aiLv];aiT=setTimeout(aiBuzz,(a.d[0]+Math.random()*(a.d[1]-a.d[0]))*1000)}
function aiBuzz(){if(paused||done||locked.has(AI))return;if(answerer>=0){aiT=setTimeout(aiBuzz,1500);return}buzz(AI);aiT=setTimeout(aiAnswer,2000)}
function aiAnswer(){if(paused||done||answerer!==AI)return;if(Math.random()<AIP[aiLv].p){P[AI].pt++;finish(`${P[AI].name} 正解！ ${cur[0]}`,"#9fe3b6")}else miss("お手つき")}
function draw(){
  const tl=(a,f)=>a.map(f).join("");
  $("pool").innerHTML=tl(pool,(c,i)=>`<span class="t" style="opacity:${built.includes(i)?.18:1}">${c}</span>`);
  $("built").innerHTML=tl(built,i=>`<span class="t">${pool[i]}</span>`);
  const pn=$("panel");pn.hidden=answerer<0||done||P[answerer].ai;
  if(!pn.hidden){pn.className="pan "+(answerer<2?"top":"bot")+(answerer%2?" r":" l");pn.style.borderColor=C[answerer];$("pjp").textContent=cur[1];
    $("ppool").innerHTML=tl(pool,(c,i)=>`<button class="t" data-i="${i}" ${built.includes(i)?"disabled":""}>${c}</button>`);
    $("pbuilt").innerHTML=tl(built,(i,k)=>`<button class="t" data-k="${k}">${pool[i]}</button>`)}
  $("mir").innerHTML=`<div class="tm" id="tm2"></div><div class="hint">${h(cur[1])}</div><div class="slot tiles">${tl(built,i=>`<span class="t">${pool[i]}</span>`)}</div><div class="tiles">${tl(pool,(c,i)=>`<span class="t" style="opacity:${built.includes(i)?.18:1}">${c}</span>`)}</div><div class="msg" style="color:${$("msg").style.color}">${h($("msg").textContent)}</div>`;
  tm();
}
function tm(){const t=done?"":answerer>=0?`${P[answerer].name} 回答中　のこり ${Math.ceil(aLeft)}秒`:`のこり ${Math.ceil(qLeft)}秒`;$("tm").textContent=t;$("ptm").textContent=t;const m=$("tm2");if(m)m.textContent=t}
function bz(){document.querySelectorAll("#buzzers .buzz").forEach(b=>{const i=+b.dataset.p,me=answerer===i&&!P[i].ai;
  b.disabled=P[i].ai||!me&&(done||answerer>=0||locked.has(i));b.innerHTML=me?"答える":`${h(P[i].name)}${restNow.has(i)?"（休み）":""}<b>${P[i].pt}点</b>`;b.style.outline=me?"4px solid #fff":""})}
function buzz(i){if(paused||done||answerer>=0||locked.has(i))return;answerer=i;aLeft=20;built=[];$("who").textContent=`${P[i].name}が回答中！`;$("msg").textContent="";draw();bz()}
function finish(t,c){done=true;answerer=-1;$("msg").style.color=c;$("msg").textContent=t;draw();bz();adv=setTimeout(nextQ,3000)}
function miss(why){
  const n=P[answerer].name;locked.add(answerer);nextRest.add(answerer);answerer=-1;built=[];
  if(locked.size>=4){nextRest=new Set();return finish(`${n} ${why}。全員アウト！正しくは ${cur[0]}（次は全員回答OK）`,"#ffb3a8")}
  $("msg").style.color="#ffb3a8";$("msg").textContent=`${n} ${why}（次の問題は休み）`;$("who").textContent="早押しチャンス！";draw();bz();
}
function check(){
  if(paused||done||answerer<0)return;const a=built.map(i=>pool[i]).join("");if(!a)return;
  if(a===cur[0].toLowerCase()){P[answerer].pt++;SEEN.add(cur[0]);sv("ep-seen",[...SEEN]);if(solo&&window.EP)EP.learn(cur[0]);finish(`${P[answerer].name} 正解！`,"#9fe3b6")}else miss("お手つき");
}
function over(){return P.some(p=>p.on&&p.pt>=rounds)||turn+1>=q.length}
function nextQ(){clearTimeout(adv);if(paused)return;if(over())spEnd();else{turn++;ask()}}
function spEnd(){const seats=[0,1,2,3].filter(i=>P[i].on);showEnd(groupsBy(seats,i=>P[i].pt),i=>`${P[i].pt}点`)}
/* ---------- しりとり・ボム回し ---------- */
const sNow=()=>S.order[S.cur];
function shStart(kind){
  mode=kind;$("sbomb").hidden=kind!=="bomb";P=mkP();
  const order=[0,1,3,2].filter(i=>P[i].on);
  S={order,alive:new Set(order),cur:0,chain:[],used:new Set(),letter:"abcdefghilmnoprstw"[Math.random()*18|0],out:[],over:false,life:{},fuseN:30,checking:false};
  order.forEach(i=>S.life[i]=3);mkBuzz("sbuzz");$("smsg").textContent="";show("shiri");sTurn();
}
function sTurn(){S.prompt=BP[Math.random()*BP.length|0];S.left=mode==="bomb"?30:60;S.end=pickEnd(S.letter);S.word="";sDraw();sW();aiTurn()}
function sAdvance(){do S.cur=(S.cur+1)%S.order.length;while(!S.alive.has(sNow()))}
function sT(){return S.over?"":mode==="bomb"?`💣 ${P[sNow()].name}が爆弾を持っている！　のこり ${Math.ceil(S.left)}秒`:`${P[sNow()].name}の番　のこり ${Math.ceil(S.left)}秒`}
function sDraw(){
  $("sbomb").style.animationDuration=S.fuseN<=6?".25s":S.fuseN<=14?".5s":"1s";
  const p=sNow(),nx=mode==="bomb"?`お題：${S.prompt}（爆弾の残り${S.fuseN}文字）`:`「${S.letter.toUpperCase()}」で始まり「${S.end.toUpperCase()}」で終わる単語`,ch=S.chain.slice(-6).map(c=>c.w).join(" → ")||"最初の単語から";
  $("swho").textContent=`生き残り ${S.alive.size}人`;$("stm").textContent=sT();$("snext").textContent=nx;$("schain").textContent=ch;
  $("smir").innerHTML=`<div class="tm" id="smtm">${sT()}</div><div class="hint">${h(nx)}</div><p class="sub">${h(ch)}</p><div class="msg">${h($("smsg").textContent)}</div>`;
  const f=$("sform");f.hidden=S.over||P[p].ai;f.className="pan "+(p<2?"top":"bot")+(p%2?" r":" l");f.style.borderColor=C[p];$("splet").textContent=nx;$("sptm").textContent=sT();
  document.querySelectorAll("#sbuzz .buzz").forEach(b=>{const i=+b.dataset.p,alive=S.alive.has(i);
    b.classList.toggle("cur",i===p&&!S.over);b.style.opacity=alive?1:.3;
    b.innerHTML=!alive?`${h(P[i].name)}<b>脱落</b>`:i===p?`${h(P[i].name)}<b>${mode==="bomb"?"💣"+"♥".repeat(S.life[i]):"回答中"}</b>`:h(P[i].name)+(mode==="bomb"?`<b>${"♥".repeat(S.life[i])}</b>`:"")});
}
function sMsg(t){$("smsg").textContent=t;sDraw()}
const ENDS={};
/* 答えられる単語が十分にある終わりの文字だけを選ぶ */
function pickEnd(L){const r=()=>"eeeyyssttddnnrrlhkgamp"[Math.random()*22|0];for(let i=0;i<40&&DLIST.length;i++){const e=r();if((ENDS[L+e]||0)>=12)return e}return DLIST.length?"e":r()}
let DICT=null,PROP=new Set(),DLIST=[];
const dictReady=(async()=>{try{
  const b=Uint8Array.from(atob(DZ),c=>c.charCodeAt(0));
  const t=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  const [a,p]=t.split("\n\n");DLIST=a.split("\n");DICT=new Set(DLIST);PROP=new Set(p.split("\n"));DLIST.forEach(x=>{if(x.length>2){const k=x[0]+x[x.length-1];ENDS[k]=(ENDS[k]||0)+1}});
}catch(e){DICT=null}})();
function localWord(){
  const L=S.letter,E=S.end,c=DLIST.filter(x=>x[0]===L&&x[x.length-1]===E&&x.length>2&&!S.used.has(x));
  if(!c.length)return null;
  const [lo,hi]=[[3,5],[4,7],[6,20]][aiLv],p=c.filter(x=>x.length>=lo&&x.length<=hi),a=p.length?p:c;
  return a[Math.random()*a.length|0];
}
function localBomb(){
  const c=[...CATS[S.prompt]].filter(x=>!S.used.has(x));if(!c.length)return null;
  const safe=c.filter(x=>S.fuseN-x.length>0);let a=safe.length?safe:c;
  if(aiLv===2){const t=safe.filter(x=>{const r=S.fuseN-x.length;return r>=1&&r<=2});if(t.length)a=t}
  else if(aiLv===0&&Math.random()<.3)a=c;
  return a[Math.random()*a.length|0];
}
async function sSubmit(){
  if(paused||S.over||S.checking)return;const w=S.word;
  if(!/^[a-z]{2,}$/.test(w))return sMsg("2文字以上の英字で入力してね");
  if(mode==="shiri"){
    if(w[0]!==S.letter)return sMsg(`最初の文字が合っていません（「${S.letter.toUpperCase()}」から始めてね）`);
    if(w[w.length-1]!==S.end)return sMsg(`最後の文字が合っていません（「${S.end.toUpperCase()}」で終わってね）`);
  }
  if(S.used.has(w))return sMsg(`${w} はもう出ています`);
  if(mode==="bomb"){
    if(!onTopic(w,S.prompt))return sMsg(`${w} はお題「${S.prompt}」に合っていません`);
  }else{
    S.checking=true;await dictReady;S.checking=false;if(S.over)return;
    if(DICT&&!DICT.has(w))return sMsg(PROP.has(w)?`${w} は固有名詞なので使用できません`:`${w} という単語は存在しません`);
  }
  S.used.add(w);S.chain.push({w,p:sNow()});S.letter=w[w.length-1];
  if(mode==="bomb"){S.fuseN-=w.length;if(S.fuseN<=0){$("smsg").textContent=`${P[sNow()].name}：${w}`;return explode(sNow(),"残り0")}}
  $("smsg").textContent=`${P[sNow()].name}：${w}`;sAdvance();sTurn();
}
function sOut(p){S.alive.delete(p);S.out.push(p);if(S.alive.size<=1)return sEnd();if(p===sNow())sAdvance();sTurn()}
function explode(hh,why){S.life[hh]--;S.fuseN=30;$("smsg").textContent=`💥 ${P[hh].name} ${why}で爆発！`+(S.life[hh]<=0?"脱落":`のこり${S.life[hh]}`);if(S.life[hh]<=0)return sOut(hh);return sTurn()}
function aiTurn(){
  clearTimeout(aiT);const tok=++aiTok;if(!solo||paused||S.over||!P[sNow()].ai)return;
  const a=AIP[aiLv],me=sNow();if(Math.random()<a.gu)return;
  aiT=setTimeout(async()=>{
    if(tok!==aiTok||paused||S.over||sNow()!==me)return;
    await dictReady;const w=mode==="bomb"?localBomb():localWord();if(tok!==aiTok||S.over||sNow()!==me)return;
    if(w){S.word=w;sW();await sSubmit()}
  },(a.w[0]+Math.random()*(a.w[1]-a.w[0]))*1000);
}
function sEnd(){
  S.over=true;clearTimeout(aiT);aiTok++;
  const order=[...S.alive,...S.out.slice().reverse()].filter(i=>P[i].on);
  showEnd(order.map(i=>[i]),i=>`${S.chain.filter(c=>c.p===i).length}語`);
}
function sW(){$("sword").textContent=S.word||"…"}
function sKey(c){if(paused||S.over||P[sNow()].ai)return;if(c==="del")S.word=S.word.slice(0,-1);else if(S.word.length<20)S.word+=c;sW()}
$("skeys").innerHTML=["qwertyuiop","asdfghjkl","zxcvbnm"].map(k=>`<div class="krow">${[...k].map(c=>`<button class="t" data-c="${c}">${c}</button>`).join("")}</div>`).join("");
/* ---------- ストップ・人数変更 ---------- */
function pause(){if(paused)return;paused=true;clearTimeout(aiT);aiTok++;clearTimeout(adv);$("pmenu").hidden=false;$("pm-cfg").hidden=true;$("pm-chg").hidden=solo}
function resume(){
  paused=false;$("pmenu").hidden=true;
  if(mode==="spell"){if(done)adv=setTimeout(nextQ,1500);else if(solo){if(answerer===AI)aiT=setTimeout(aiAnswer,600);else aiSched()}}
  else aiTurn();
}
function applyChange(){
  const seats=SEATS[cnt];
  P.forEach((p,i)=>{
    const now=seats.includes(i),nm=($("n"+i).value||`プレイヤー${i+1}`);
    if(now&&(!p.on||p.name!==nm)){p.joined=true;p.pt=0;p.name=nm;if(mode!=="spell"){S.out=S.out.filter(x=>x!==i);S.alive.add(i);S.life[i]=3}}
    if(!now){p.on=false;if(mode!=="spell")S.alive.delete(i)}else p.on=true;
  });
  $("pm-cfg").hidden=true;$("pmenu").hidden=true;paused=false;
  if(mode==="spell"){mkBuzz("buzzers");ask();return}
  S.order=[0,1,3,2].filter(i=>P[i].on);mkBuzz("sbuzz");
  if(S.alive.size<2){sEnd();return}
  S.cur=0;if(!S.alive.has(sNow()))sAdvance();
  sTurn();
}
/* ---------- イベント ---------- */
$("toSpell").onclick=()=>openSetup("spell");$("toShiri").onclick=()=>openSetup("shiri");$("toBomb").onclick=()=>openSetup("bomb");
document.querySelectorAll("#bar button").forEach(b=>b.onclick=()=>{const t=b.dataset.s;$("pwarn").textContent="";if(t==="home")renderAll();show(t);if(window.EP)EP.tab(t)});
["home1","home2","home4"].forEach(id=>$(id).onclick=()=>show("home"));
let ht="solo";function homeTab(t){ht=t;["coop","duo","solo"].forEach(k=>$("h-"+k).hidden=k!==t);document.querySelectorAll("#hseg button").forEach(b=>b.classList.toggle("on",b.dataset.t===t))}
document.querySelectorAll("#hseg button").forEach(b=>b.onclick=()=>homeTab(b.dataset.t));homeTab("solo");
$("start").onclick=startFromSetup;$("pstart").onclick=startPractice;
$("again").onclick=()=>{if(solo)startPractice();else openSetup(curGame)};
$("reset").onclick=()=>{SEEN=new Set();sv("ep-seen",[]);showLeft();$("resetmsg").textContent="もう一度すべての単語が出るようになりました。"};
$("pbtn").onclick=pause;$("pm-resume").onclick=resume;
$("pm-home").onclick=()=>show("home");
$("pm-chg").onclick=()=>{
  const act=P.filter(p=>p.on).length;cnt=Math.min(4,Math.max(2,act));
  $("pm-cfg").insertBefore($("pcfg"),$("pm-apply"));$("pm-cfg").hidden=false;pickCnt();
  P.forEach((p,i)=>{const e=$("n"+i);if(e&&p.on)e.value=p.name});dim();
};
$("pm-apply").onclick=applyChange;
$("buzzers").onclick=e=>{const b=e.target.closest(".buzz");if(!b)return;const i=+b.dataset.p;if(P[i].ai)return;if(i===answerer)check();else buzz(i)};
$("ppool").onclick=e=>{const b=e.target.closest(".t");if(!b||paused||done||answerer<0)return;built.push(+b.dataset.i);draw()};
$("pbuilt").onclick=e=>{const b=e.target.closest(".t");if(!b||paused||done)return;built.splice(+b.dataset.k,1);draw()};
$("pclr").onclick=()=>{if(!done&&!paused){built=[];draw()}};
$("pgo").onclick=check;
$("pass").onclick=()=>{if(!paused&&!done)finish(`正しくは ${cur[0]}`,"#f3f1e4")};
$("sgo").onclick=()=>{if(!P[sNow()].ai)sSubmit()};
$("sdel").onclick=()=>sKey("del");
$("skeys").onclick=e=>{const b=e.target.closest(".t");if(b)sKey(b.dataset.c)};
document.addEventListener("keydown",e=>{
  if(!$("game").hidden&&["1","2","3","4"].includes(e.key)){const i=+e.key-1;if(P[i]&&P[i].on&&!P[i].ai){if(i===answerer)check();else buzz(i)}}
  if(!$("shiri").hidden){if(/^[a-z]$/i.test(e.key))sKey(e.key.toLowerCase());else if(e.key==="Backspace")sKey("del");else if(e.key==="Enter"&&!paused&&!P[sNow()].ai)sSubmit()}
});
setInterval(()=>{
  if(paused)return;
  if(!$("game").hidden&&!done){
    if(answerer>=0){aLeft-=.1;if(aLeft<=0)return miss("時間切れ")}else{qLeft-=.1;if(qLeft<=0)return finish(`時間切れ。正しくは ${cur[0]}`,"#f3f1e4")}
    tm();
  }
  if(!$("shiri").hidden&&!S.over&&!S.checking){
    S.left-=.1;
    if(S.left<=0){if(mode==="bomb")return explode(sNow(),"時間切れ");$("smsg").textContent=`${P[sNow()].name} 時間切れで脱落`;return sOut(sNow())}
    const t=sT();$("stm").textContent=t;$("sptm").textContent=t;const m=$("smtm");if(m)m.textContent=t;
  }
},100);
/* ---------- 初期化 ---------- */
pick($("lv"),LVS,()=>lv,v=>lv=v);
pick($("extra"),EXS,()=>extra,v=>extra=v);
pick($("rounds"),RDS,()=>rounds,v=>rounds=v);
pick($("pgame"),Object.entries(GN),()=>pg,v=>pg=v);
pick($("aiSel"),AIN.map((t,i)=>[i,t]),()=>aiLv,v=>aiLv=v);
pickCnt();renderAll();showLeft();show("home");
