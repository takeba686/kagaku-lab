/* オンライン対戦の進行。画面や通信を含まない。r=部屋の記録を受け取り、書き換える項目を返す（null は何もしない）
   時刻の項目には TS を入れて返し、online.js がサーバーの時刻に置きかえる */
const NET=(()=>{
const TS="__ts__",REVEAL=3.5,QT=20,AT=20;
const rnd=a=>a[Math.random()*a.length|0];
const ALL=[...W.kyotsu,...W.handai,...W.kyodai],JP=Object.fromEntries(ALL);
const act=r=>r.ps.filter(u=>!(r.g.gone||[]).includes(u));
const nm=(r,u)=>String((r.nm||{})[u]||"？").slice(0,12);
const turnSec=r=>r.mode==="bomb"?30:60;
function finish(r,g,groups){
  const res=points(groups),pl={};let k=1;groups.forEach(x=>{x.forEach(u=>pl[u]=k);k+=x.length});
  return{st:"end",g,res,pl,rm:r.mode,endAt:TS,at:TS};
}
/* ---- スペリング ---- */
const spEnd=(r,g)=>{const a=r.ps.filter(u=>!(g.gone||[]).includes(u));return finish(r,g,[...(a.length?groupsBy(a,u=>g.pt[u]||0):[]),...(g.gone||[]).slice().reverse().map(u=>[u])])};
function newQ(r,g,prev){
  g.prev=prev;g.ans="";g.msg="";const a=r.ps.filter(u=>!g.gone.includes(u));
  if(a.length<2||a.some(u=>g.pt[u]>=r.rounds)||g.qn+1>=g.q.length)return spEnd(r,g);
  g.qn++;g.w=g.q[g.qn];g.jp=JP[g.w]||"";
  g.rest=a.every(u=>g.next.includes(u))?[]:g.next;g.next=[];g.lock=g.rest.slice();
  g.pool=shuffle([...g.w].concat(Array.from({length:r.extra},()=>rnd("abcdefghijklmnopqrstuvwxyz")))).join("");
  g.ql=QT;g.dl=REVEAL;return{g,at:TS};
}
function miss(r,g,u,why){
  g.lock.push(u);g.next.push(u);g.ans="";
  const a=r.ps.filter(x=>!g.gone.includes(x));
  if(a.every(x=>g.lock.includes(x))){g.next=[];return newQ(r,g,{w:g.w,jp:g.jp,t:`${nm(r,u)} ${why}。全員アウト！`,ok:false})}
  g.msg=`${nm(r,u)} ${why}（次の問題は休み）`;g.ql=Math.max(g.ql,5);g.dl=0;return{g,at:TS};
}
/* ---- しりとり・ボム回し ---- */
function turn(r,g,u){g.cur=u;if(r.mode==="bomb")g.prompt=rnd(BP);else g.end=pickEnd(g.letter);return{g,at:TS}}
const after=(r,g,u)=>{const n=r.ps.length;let i=r.ps.indexOf(u);for(let k=0;k<n;k++){i=(i+1)%n;if(g.alive.includes(r.ps[i]))return r.ps[i]}return u};
function out(r,g,u){
  g.alive=g.alive.filter(x=>x!==u);g.out.push(u);
  if(g.alive.length<=1)return finish(r,g,[...g.alive,...g.out.slice().reverse()].map(x=>[x]));
  return u===g.cur?turn(r,g,after(r,g,u)):{g};
}
function boom(r,g,u,why){g.life[u]--;g.fuse=30;g.msg=`💥 ${nm(r,u)} ${why}で爆発！${g.life[u]<=0?"脱落":`のこり♥${g.life[u]}`}`;return g.life[u]<=0?out(r,g,u):turn(r,g,u)}
const copy=r=>JSON.parse(JSON.stringify(r.g));
return{TS,JP,ALL,turnSec,act,nm,
/* いまの局面で、あと何秒か（負なら時間切れ）。wait>0 は正解の表示中 */
clock(r,now){const t=(now-r.at)/1000,g=r.g;if(r.mode!=="spell")return{left:turnSec(r)-t,wait:0};if(g.ans)return{left:AT-t,wait:0};return{left:g.ql+g.dl-t,wait:g.dl-t}},
start(r){
  if(r.st==="lobby"&&PARTY.is(r.mode))return PARTY.start(r);
  if(r.st!=="lobby"||r.ps.length<2)return null;const base={st:"play",t0:TS,at:TS,nm:Object.fromEntries(r.ps.map(u=>[u,nm(r,u)]))};
  if(r.mode==="spell"){
    const src=r.lv==="mix"?ALL:(W[r.lv]||W.kyodai),g={qn:-1,q:shuffle([...new Set(src.map(x=>x[0]))]).slice(0,40),pt:Object.fromEntries(r.ps.map(u=>[u,0])),ord:r.ps.slice(),gone:[],next:[],lock:[],rest:[]};
    return{...base,...newQ(r,g,null)};
  }
  const g={ord:r.ps.slice(),alive:r.ps.slice(),out:[],letter:rnd("abcdefghilmnoprstw"),used:[],chain:[],life:Object.fromEntries(r.ps.map(u=>[u,3])),n:Object.fromEntries(r.ps.map(u=>[u,0])),fuse:30,msg:""};
  return{...base,...turn(r,g,rnd(r.ps))};
},
buzz(r,u,qn,now){
  if(r.st!=="play"||r.mode!=="spell"||r.g.qn!==qn||r.g.ans||r.g.lock.includes(u)||!act(r).includes(u))return null;
  const c=this.clock(r,now);if(c.wait>0||c.left<=-1)return null;const g=copy(r);g.ans=u;g.ql=Math.max(1,Math.min(QT,c.left));g.dl=0;g.msg="";return{g,at:TS};
},
answer(r,u,qn,word){
  if(r.st!=="play"||r.mode!=="spell"||r.g.qn!==qn||r.g.ans!==u)return null;const g=copy(r);
  if(word!==g.w)return miss(r,g,u,"お手つき");
  g.pt[u]++;return newQ(r,g,{w:g.w,jp:g.jp,t:`${nm(r,u)} 正解！`,ok:true});
},
/* 入力の確認。だめな理由を返す（よければ空文字）。辞書の確認は画面側 */
bad(r,w){const g=r.g;
  if(!/^[a-z]{2,20}$/.test(w))return"2文字以上の英字で入力してください";
  if(r.mode==="shiri"){if(w[0]!==g.letter)return`「${g.letter.toUpperCase()}」から始めてください`;if(w[w.length-1]!==g.end)return`「${g.end.toUpperCase()}」で終わってください`}
  if(g.used.includes(w))return`${w} はもう出ています`;
  if(r.mode==="bomb"&&!(CATS[g.prompt]&&onTopic(w,g.prompt)))return`${w} はお題に合っていません`;
  return""},
word(r,u,w){
  if(r.st!=="play"||r.mode==="spell"||r.g.cur!==u||this.bad(r,w))return null;const g=copy(r);
  g.used.push(w);g.n[u]++;g.chain=[...g.chain,w].slice(-6);g.letter=w[w.length-1];g.msg=`${nm(r,u)}：${w}`;
  if(r.mode==="bomb"){g.fuse-=w.length;if(g.fuse<=0)return boom(r,g,u,"残り0")}
  return turn(r,g,after(r,g,u));
},
timeout(r,now){
  if(r.st!=="play"||PARTY.is(r.mode)||this.clock(r,now).left>0)return null;const g=copy(r);
  if(r.mode==="spell")return g.ans?miss(r,g,g.ans,"時間切れ"):newQ(r,g,{w:g.w,jp:g.jp,t:"時間切れ",ok:false});
  if(r.mode==="bomb")return boom(r,g,g.cur,"時間切れ");
  g.msg=`${nm(r,g.cur)} 時間切れで脱落`;return out(r,g,g.cur);
},
quit(r,u,now){
  if(r.st!=="play")return null;const g=copy(r);
  if(PARTY.is(r.mode)){if(g.gone.includes(u))return null;g.gone.push(u);return{g}}
  if(r.mode!=="spell"){if(!g.alive.includes(u))return null;g.msg=`${nm(r,u)} が抜けました`;return out(r,g,u)}
  if(g.gone.includes(u))return null;g.gone.push(u);const a=r.ps.filter(x=>!g.gone.includes(x));
  if(a.length<2)return spEnd(r,g);
  if(g.ans===u){g.ans="";g.dl=0;g.ql=Math.max(g.ql,5)}else if(g.ans)return{g};
  if(a.every(x=>g.lock.includes(x))){g.next=[];return newQ(r,g,{w:g.w,jp:g.jp,t:`${nm(r,u)} が抜けました`,ok:false})}
  g.msg=`${nm(r,u)} が抜けました`;return r.g.ans===u?{g,at:TS}:{g};
}};
})();
