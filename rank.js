/* 順位タブ：ログインとランキング */
LABS.rank=app=>{
const $=s=>app.querySelector(s),C=window.CLOUD,esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const B=[['wx','今週の獲得経験値','pt'],['xp','合計の経験値','pt'],['t_riron','60秒アタック 理論','問'],['t_muki','60秒アタック 無機','問'],['t_yuki','60秒アタック 有機','問'],['lab','未知の水溶液（理論）','点'],['eq','平衡シフト（理論）','点'],['ion','未知イオン（無機）','点'],['org','未知化合物（有機）','点'],['route','合成ルート（有機）','点'],['th','思考問題のクリア数（有機）','題']];
let cur='wx',req=0,edit=false;
const top=h=>`<header class="top"><div class="w"><nav class="labs" aria-label="ラボの切り替え"><a href="#riron">理論</a><a href="#muki">無機</a><a href="#yuki">有機</a><a href="#rank" aria-current="page">順位</a></nav><h1>ランキング</h1>${h}</div></header>`;
const wrap=h=>`<div class="w rk">${h}</div>`;
function draw(){
 if(C.state=='off')return app.innerHTML=top('<p>ログインとランキングは準備中です。</p>')+wrap('<p>いまは、解いた記録がこの端末のブラウザに保存されます。</p>');
 if(C.state=='err'){app.innerHTML=top('<p>サーバーにつながりませんでした。</p>')+wrap('<p>問題は解けます。記録はこの端末に残り、次につながったときに合わせます。</p><button class="go" id="re">もう一度つなぐ</button>');return $('#re').onclick=()=>location.reload()}
 if(!C.user){app.innerHTML=top('<p>ログインすると、記録がアカウントに残り、ランキングに参加できます。</p><button class="go" id="in">Googleでログイン</button><p id="er" role="status"></p>')+wrap('<p>ログインしなくても問題は解けます。この端末で解いた記録は、ログインしたときに引き継がれます。</p>');
  return $('#in').onclick=async()=>{$('#in').disabled=true;try{await C.login()}catch(e){$('#in').disabled=false;$('#er').textContent=e.code=='auth/popup-blocked'?'ログイン画面がブロックされました。ブラウザの設定でポップアップを許可してください。':e.code=='auth/unauthorized-domain'?'このサイトのアドレスが Firebase の承認済みドメインに入っていません。':/closed|cancelled/.test(e.code)?'ログインを中止しました。':'ログインできませんでした。SafariかChromeで開き直して試してください。'}}}
 const j=C.row&&!edit;
 app.innerHTML=top(j?`<p class="me"><b>${esc(C.row.name)}</b><span>今週 ${C.row.wk==C.week()?C.row.wx:0}pt</span></p>`:`<form id="nf"><label for="nm">ランキングに出す名前（12文字まで）</label><div class="nr"><input id="nm" maxlength="12" autocomplete="off" value="${C.row?esc(C.row.name):''}"><button class="go">${C.row?'変更':'参加する'}</button></div><p id="er" role="status">本名は使わないでください。ログインした全員に見えます。</p></form>`)+
 wrap(`<label for="bd" class="hd"><h2>順位表</h2></label><select id="bd">${B.map(([k,t])=>`<option value="${k}"${k==cur?' selected':''}>${t}</option>`).join('')}</select><p class="tag" id="nt"></p><ol id="ls"></ol>
 <details><summary>アカウントと設定</summary><div class="two">${C.row?'<button class="sub" id="cn">名前を変える</button><button class="sub" id="qt">ランキングから抜ける</button>':''}<button class="sub" id="lo">ログアウト</button><label for="mv">Claudeのページの記録を移す（引っ越しコードを貼る）</label><textarea id="mv" rows="3"></textarea><button class="sub" id="mg">記録を移す</button><p id="ms" role="status"></p></div></details>`);
 if($('#nf'))$('#nf').onsubmit=async e=>{e.preventDefault();const v=$('#nm').value.trim();if(!v)return $('#er').textContent='名前を入れてください。';try{await C.join(v);edit=false;draw()}catch(x){$('#er').textContent=x.message=='wait'?'記録を読み込んでいます。少し待ってからもう一度押してください。':'登録できませんでした。通信を確認してください。'}};
 if($('#cn'))$('#cn').onclick=()=>{edit=true;draw();$('#nm').focus()};
 let arm=0;if($('#qt'))$('#qt').onclick=async e=>{if(!arm){arm=1;return e.target.textContent='もう一度押すと順位表から消えます（学習記録は残ります）'}try{await C.quit()}catch(x){e.target.textContent='抜けられませんでした。もう一度試してください'}};
 $('#lo').onclick=()=>C.logout();
 $('#mg').onclick=async()=>{try{const r=await C.move($('#mv').value);$('#ms').textContent=r.c?`${r.c}つのラボの記録を移しました。読み直します…`:'こちらの記録のほうが進んでいるため、移しませんでした。';if(r.c)setTimeout(()=>location.reload(),1200)}catch(e){$('#ms').textContent='コードを読み取れませんでした。全部コピーできているか確認してください。'}};
 $('#bd').onchange=e=>{cur=e.target.value;list()};list()}
async function list(){const id=++req,[k,,u]=B.find(b=>b[0]==cur);$('#nt').textContent='読み込んでいます…';$('#ls').innerHTML='';try{const r=await C.board(k);if(id!=req)return;$('#nt').textContent=r.length?(k=='wx'?'毎週月曜0時に0からスタート。':''):'まだ記録がありません。最初の1人になろう。';let p=0,last=null;
 $('#ls').innerHTML=r.map((x,i)=>{if(x.v!==last){p=i+1;last=x.v}return`<li class="p${p}${x.id==C.user.uid?' mine':''}"><i>${p}</i><b>${esc(x.name)}${x.id==C.user.uid?'（自分）':''}</b><span>${x.v}${u}</span></li>`}).join('')}catch(e){if(id==req)$('#nt').textContent='順位を読み込めませんでした。通信を確認してください。'}}
let key='';C.onrow=()=>{const a=document.activeElement;if(a&&app.contains(a)&&/INPUT|TEXTAREA/.test(a.tagName))return;const n=JSON.stringify(C.row);if(n!=key){key=n;draw()}};
LABS.rank.show=()=>{if(C.user&&$('#ls'))list()};draw()};
