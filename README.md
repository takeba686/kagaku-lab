# 化学ラボ

理論・無機・有機の大学受験化学を鍛えるゲーム。GitHub Pages で動く静的サイト。

- `index.html` 画面と切り替え
- `riron.js` / `muki.js` / `yuki.js` 各ラボの問題と画面
- `rank.js` / `cloud.js` 順位表、ログイン、記録の保存（Firebase）
- `config.js` Firebase の接続設定（未設定なら、記録は端末だけに残る）
- `kanbun/index.html` 漢文道場（句形・重要語・模擬試験）。ログインは化学ラボと共通、記録は `users/{uid}/labs/kanbun`、順位は `kanbun_rank`
- `firestore.rules` 記録を守るルール（Firebase の画面に貼って使う）

更新するときは、`index.html` の `?v=6` の数字を1つ増やす（古いファイルがブラウザに残って混ざるのを防ぐため）。
