/* 順位タブ：ログインとランキング */
LABS.rank=app=>{
const $=s=>app.querySelector(s),C=window.CLOUD,esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const B=[['xp','合計の経験値','pt'],['t_riron','60秒アタック 理論','問'],['t_muki','60秒アタック 無機','問'],['t_yuki','60秒アタック 有機','問'],['lab','未知の水溶液（理論）','点'],['eq','平衡シフト（理論）','点'],['ion','未知イオン（無機）','点'],['org','未知化合物（有機）','点'],['route','合成ルート（有機）','点'],['th','思考問題のクリア数（有機）','題']];
/* 引っ越しの実行と、結果の言葉 */
const moving=async(t,say)=>{for(let i=0;i<20;i++)try{const r=await C.move(t);C.drop();say(r.add?`${r.add}pt分の記録を移しました。読み直します…`:'この記録はもう移してあります。',1);if(r.add)setTimeout(()=>location.reload(),1500);return}catch(e){if(e.message=='wait'&&i<19){say('記録を読み込んでいます…');await new Promise(r=>setTimeout(r,500));continue}
 return say(e.message=='who'?'ログイン中のIDが、この記録の持ち主と違います。何も変えていません。':e.message=='wait'?'記録を読み込めませんでした。通信を確認して、もう一度押してください。':e.code=='permission-denied'?'保存が許可されませんでした。Firestoreの「ルール」に firestore.rules を貼って「公開」してください。':/unavail|network/.test(e.code)?'通信できませんでした。もう一度押してください。':'記録を読み取れませんでした。リンクやコードが途中で切れていないか確認してください。')}};
let cur='xp',req=0,edit=false,mode=0;
const CR='<svg viewBox="0 0 40 30" aria-hidden="true"><path d="M4 8l8 7 8-13 8 13 8-7-3 17H7Z" fill="#ffd02e" stroke="#8a6500" stroke-width="2" stroke-linejoin="round"/></svg>';
const why=x=>({'auth/email-already-in-use':'このIDはもう使われています。別のIDにしてください。','auth/invalid-credential':'IDかパスワードが違います。','auth/invalid-login-credentials':'IDかパスワードが違います。','auth/wrong-password':'IDかパスワードが違います。','auth/user-not-found':'IDかパスワードが違います。','auth/user-disabled':'このIDは止められています。','auth/weak-password':'もっと長く、推測されにくいパスワードにしてください。','auth/password-does-not-meet-requirements':'もっと長く、推測されにくいパスワードにしてください。','auth/too-many-requests':'失敗が続いたため一時的に止まっています。しばらく待ってから試してください。','auth/network-request-failed':'通信できませんでした。電波を確認してください。','auth/operation-not-allowed':'ID登録がまだ有効になっていません（Firebaseの「メール / パスワード」がオフです）。','auth/configuration-not-found':'ID登録がまだ有効になっていません（FirebaseのAuthenticationが未設定です）。'})[x&&x.code]||'うまくいきませんでした。少し待ってからもう一度試してください。';
const top=h=>`<header class="top"><div class="w"><nav class="labs" aria-label="ラボの切り替え"><a href="#riron">理論</a><a href="#muki">無機</a><a href="#yuki">有機</a><a href="#rank" aria-current="page">順位</a></nav><h1>ランキング</h1>${h}</div></header>`;
const wrap=h=>`<div class="w rk">${C.pend()?`<div class="mvb"><h2>${esc(C.pend().split('~')[1]||'')} の記録が届いています</h2><p id="mt" role="status">${C.user?'Claudeのページで解いた記録を、いまのIDに足します。':'上でログインすると、ここに「記録を入れる」ボタンが出ます。'}</p>${C.user?'<button class="go" id="mk">記録を入れる</button>':''}</div>`:''}${h}</div>`;
function draw(){
 if(C.state=='wait')return app.innerHTML=top('<p role="status">つないでいます…</p>')+wrap('<p>問題は、このあいだも「理論」「無機」「有機」から解けます。</p>');
 if(C.state=='off')return app.innerHTML=top('<p>ログインとランキングは準備中です。</p>')+wrap('<p>いまは、解いた記録がこの端末のブラウザに保存されます。</p>');
 if(C.state=='err'){app.innerHTML=top('<p>サーバーにつながりませんでした。</p>')+wrap('<p>問題は解けます。記録はこの端末に残り、次につながったときに合わせます。</p><button class="go" id="re">もう一度つなぐ</button>');return $('#re').onclick=()=>location.reload()}
 if(!C.user){app.innerHTML=top(`<p>ログインすると、ほかの端末でも続きから解けて、ランキングに参加できます。</p><div class="sw2" role="group" aria-label="ログインか新規登録か">${[[0,'ログイン'],[1,'はじめて使う']].map(([v,t])=>`<button data-m="${v}" aria-pressed="${mode==v}">${t}</button>`).join('')}</div>
  <form id="lf"><label for="id">ID${mode?'（半角の英数字と _ - で4〜20文字）':''}</label><input id="id" name="username" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" maxlength="20"><label for="pw">パスワード${mode?'（8文字以上）':''}</label><input id="pw" name="password" type="password" autocomplete="${mode?'new-password':'current-password'}">${mode?'<label for="p2">パスワードをもう一度</label><input id="p2" type="password" autocomplete="new-password">':''}<label class="ck"><input type="checkbox" id="sp">パスワードを表示</label><button class="go" id="in">${mode?'登録して始める':'ログイン'}</button><p id="er" role="alert"></p></form>`)+
  wrap(mode?'<h2>登録の前に</h2><p>パスワードを忘れると元に戻せません。スマホのパスワード保存を使うか、メモしておいてください。</p><p>ほかのサイトと同じパスワードや、本名のIDは使わないでください。</p>':'<p>ログインしなくても問題は解けます。この端末で解いた記録は、ログインしたときに引き継がれます。</p>');
  app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const v=$('#id').value;mode=+b.dataset.m;draw();$('#id').value=v});
  $('#sp').onchange=e=>['#pw','#p2'].forEach(q=>$(q)&&($(q).type=e.target.checked?'text':'password'));
  return $('#lf').onsubmit=async e=>{e.preventDefault();const id=C.cleanId($('#id').value),pw=$('#pw').value,er=t=>$('#er').textContent=t;if(!C.okId(id))return er('IDは半角の英数字と _ - で4〜20文字です。');if(mode&&pw.length<8)return er('パスワードは8文字以上にしてください。');if(!pw)return er('パスワードを入れてください。');if(mode&&pw!=$('#p2').value)return er('2つのパスワードが違います。');
   $('#in').disabled=true;er('確認しています…');try{await(mode?C.signup(id,pw):C.login(id,pw))}catch(x){$('#in').disabled=false;er(why(x))}}}
 const j=C.row&&!edit;
 app.innerHTML=top(j?`<p class="me"><b>${esc(C.row.name)}</b><span>今週 <b id="wx">${C.row.wk==C.week()?C.row.wx:0}</b>pt</span></p><p class="gap" id="gp" hidden></p>`:`<form id="nf"><label for="nm">ランキングに出す名前（12文字まで）</label><div class="nr"><input id="nm" maxlength="12" autocomplete="off" value="${C.row?esc(C.row.name):''}"><button class="go">${C.row?'変更':'参加する'}</button></div><p id="er" role="status">本名は使わないでください。ログインした全員に見えます。</p></form>`)+
 wrap(`<div id="cp"></div><h2>今週の順位</h2><p class="tag">解くほど増える。初めての正解と解き直しは高得点、思考問題はもっと高い。月曜0時に0から。</p><p class="tag" id="nt" role="status"></p><ol id="ls"></ol>
 <details id="dv"><summary>部門別の順位</summary><label class="tag" for="bd">部門</label><select id="bd">${B.map(([k,t])=>`<option value="${k}"${k==cur?' selected':''}>${t}</option>`).join('')}</select><p class="tag" id="n2" role="status"></p><ol id="l2" class="ls"></ol></details>
 <details><summary>アカウントと設定</summary><p style="margin:8px 0 12px">ログイン中のID：<b>${esc(C.id())}</b>${C.founder()&&C.row?`<br>王冠の準備：<b>${C.row.pw?'できています':'Firestoreのルールがまだ古いままです'}</b>`:''}</p><div class="two">${C.row?'<button class="sub" id="cn">名前を変える</button><button class="sub" id="qt">ランキングから抜ける</button>':''}<button class="sub" id="lo">ログアウト</button><form id="cf"><b>パスワードを変える</b><label for="o1">今のパスワード</label><input id="o1" type="password" autocomplete="current-password"><label for="n1">新しいパスワード（8文字以上）</label><input id="n1" type="password" autocomplete="new-password"><button class="sub">変える</button><p id="ce" role="status"></p></form><label for="mv">Claudeのページの記録を移す（引っ越しコードを貼る）</label><textarea id="mv" rows="3"></textarea><button class="sub" id="mg">記録を移す</button><p id="ms" role="status"></p></div></details>`);
 if($('#nf'))$('#nf').onsubmit=async e=>{e.preventDefault();const v=$('#nm').value.trim();if(!v)return $('#er').textContent='名前を入れてください。';try{await C.join(v);edit=false;draw()}catch(x){$('#er').textContent=x.message=='wait'?'記録を読み込んでいます。少し待ってからもう一度押してください。':'登録できませんでした。通信を確認してください。'}};
 if($('#cn'))$('#cn').onclick=()=>{edit=true;draw();$('#nm').focus()};
 let arm=0;if($('#qt'))$('#qt').onclick=async e=>{if(!arm){arm=1;return e.target.textContent='もう一度押すと順位表から消えます（学習記録は残ります）'}try{await C.quit()}catch(x){e.target.textContent='抜けられませんでした。もう一度試してください'}};
 $('#lo').onclick=()=>C.logout();
 $('#cf').onsubmit=async e=>{e.preventDefault();const o=$('#o1').value,v=$('#n1').value;if(v.length<8)return $('#ce').textContent='新しいパスワードは8文字以上にしてください。';$('#ce').textContent='変えています…';try{await C.repass(o,v);e.target.reset();$('#ce').textContent='パスワードを変えました。'}catch(x){$('#ce').textContent=/credential|wrong/.test(x.code)?'今のパスワードが違います。':why(x)}};
 $('#mg').onclick=()=>moving($('#mv').value,x=>{$('#ms').textContent=x});
 if($('#mk'))$('#mk').onclick=()=>{$('#mk').disabled=true;moving(C.pend(),(x,ok)=>{const b=$('#mk'),m=$('#mt');if(m)m.textContent=x;if(b){b.disabled=x.endsWith('…');if(ok)b.remove()}})};
 $('#bd').onchange=e=>{cur=e.target.value;part()};$('#dv').ontoggle=e=>{if(e.target.open)part()};list()}
const rows=(r,u,win=[])=>{let p=0,last=null;const me=x=>x.id==C.user.uid;r.forEach((x,i)=>{if(x.v!==last){p=i+1;last=x.v}x.p=p});return r.filter((x,i)=>i<50||me(x)).map(x=>`<li class="p${x.p}${me(x)?' mine':''}"><i>${x.p}</i><b>${win.includes(x.id)?CR:''}${esc(x.name)}${me(x)?'（自分）':''}</b><span>${x.v}${u}</span></li>`).join('')};
async function list(){const id=++req;$('#nt').textContent='読み込んでいます…';
 try{const[r,w]=await Promise.all([C.board('wx'),C.champ().catch(()=>[])]);if(id!=req||!$('#ls'))return;
 $('#cp').innerHTML=w.length?`<div class="ch">${CR}<div><small>${w[0].founder?'最初の王冠':'先週の1位'}</small><b>${w.map(x=>esc(x.name)).join('、')}</b></div>${w[0].founder?'':`<b>${w[0].v}pt</b>`}</div>`:'';
 $('#nt').textContent=r.length?'':'今週はまだ誰も解いていません。1問解けば1位です。';$('#ls').innerHTML=rows(r,'pt',w.map(x=>x.id));
 const g=$('#gp');if(!g)return;const m=r.find(x=>x.id==C.user.uid),up=m&&r.filter(x=>x.v>m.v).pop(),dn=m&&r.find(x=>x.v<m.v),tie=m&&r.filter(x=>x.v==m.v).length>1;
 g.hidden=!r.length;g.textContent=!m?'1問正解すると順位がつきます':up?`あと${up.v-m.v+1}ptで${up.p}位`:tie?'同点で1位。あと1ptで単独1位':dn?`1位。2位と${m.v-dn.v}pt差`:'今のところ1位'}
 catch(e){if(id==req&&$('#nt'))$('#nt').textContent='順位を読み込めませんでした。通信を確認して、開き直してください。'}}
async function part(){const k=cur,u=B.find(b=>b[0]==k)[2];$('#n2').textContent='読み込んでいます…';$('#l2').innerHTML='';try{const r=await C.board(k);if(k!=cur||!$('#l2'))return;$('#n2').textContent=r.length?'':'まだ記録がありません。';$('#l2').innerHTML=rows(r,u)}catch(e){if($('#n2'))$('#n2').textContent='読み込めませんでした。'}}
/* 自分の点だけが変わったときは、開いている設定や入力を残したまま順位表だけ直す */
let nm;C.onrow=()=>{const v=C.row?C.row.name+'|'+(C.row.pw||''):C.row;if(v!==nm){nm=v;edit=false;return draw()}if($('#wx')){$('#wx').textContent=C.row.wk==C.week()?C.row.wx:0;if(!app.hidden)list()}};
C.ready.then(draw);
LABS.rank.show=()=>{if(C.user&&$('#ls'))list()};draw()};
