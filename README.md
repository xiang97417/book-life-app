# 穿書人生（獨立 App）

Expo + WebView，遊戲內容全部打包在本機，離線可玩。登入帳號後進度自動同步雲端（https://book-life.onrender.com），換手機／更新 App 登入同一帳號即接續，本機存檔永遠保留。

- package: `com.laotuo.booklife`
- 打包：`eas build -p android --profile preview`（首次需 `eas init` 建立專案）
- 重新同步遊戲內容：執行 `node scripts/sync-game.js` 重新內嵌 ../book-life 最新版
- iOS 免費網頁版（Safari 加到主畫面）：https://xiang97417.github.io/book-life/
