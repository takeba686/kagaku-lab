# 化学ラボ

理論・無機・有機の大学受験化学を鍛えるゲーム。GitHub Pages で動く静的サイト。

- `index.html` 画面と切り替え
- `riron.js` / `muki.js` / `yuki.js` 各ラボの問題と画面
- `mixg.js` 混合物の分析（無機の系統分析・有機の抽出による分離）
- `note.js` 暗記ノート（3ラボ共通の表と確認テスト）
- `rank.js` / `cloud.js` 順位表、ログイン、記録の保存（Firebase）
- `config.js` Firebase の接続設定（未設定なら、記録は端末だけに残る）
- `kanbun/index.html` 漢文道場（句形・重要語・模擬試験）。ログインは化学ラボと共通、記録は `users/{uid}/labs/kanbun`、順位は `kanbun_rank`
- `eitango/` 英単語パーティー（1台対戦・練習・オンライン対戦・協力のボス討伐・2v2の綱引き）。ログインは共通、覚えた単語は `users/{uid}/labs/eitango`、順位は `ep_rank`、対戦の部屋は `ep_rooms`。`rules.js` が個人戦の進行、`party.js` が協力と2v2、`art.js` が絵、`online.js` が通信と画面。更新時は `eitango/index.html` の `?v=` を増やす
- `firestore.rules` 記録を守るルール（Firebase の画面に貼って使う）

更新するときは、`index.html` の `?v=10` の数字を1つ増やす（古いファイルがブラウザに残って混ざるのを防ぐため）。
