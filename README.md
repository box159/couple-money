# 兩人帳本

兩個人一起記帳、分帳、結清的手機網頁。放在 GitHub Pages，資料存在 Firebase Firestore，用 Google 帳號登入。

- `index.html`：整個網頁（加上 Google 登入與「附近店家」）。
- `firebase-config.js`：Firebase 網頁設定（本來就公開，不是密碼）。
- `firestore.rules`：安全規則範本。實際規則（填好兩人的 Gmail）只放在 Firebase 主控台。
- `vendor/`：Firebase JS SDK 13.5.1（compat 版）。

附近店家用手機定位，再查 OpenStreetMap（Overpass API）附近有名字的店，不需要金鑰。
