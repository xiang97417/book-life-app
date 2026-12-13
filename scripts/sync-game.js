// 把 ../book-life 的網頁版遊戲內嵌進 App（gameHtml.js），離線可玩、
// 登入/雲端存檔連 https://book-life.onrender.com。
// 用法：node scripts/sync-game.js
const fs = require("fs");
const path = require("path");
const gameDir = path.resolve(__dirname, "../../book-life");
let html = fs.readFileSync(path.join(gameDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(gameDir, "style.css"), "utf8");
const js = fs.readFileSync(path.join(gameDir, "app.js"), "utf8");
html = html
  .replace(/<link rel="manifest"[^>]*>\n?/, "")
  .replace(/<link rel="icon"[^>]*>\n?/, "")
  .replace(/<link rel="apple-touch-icon"[^>]*>\n?/, "")
  .replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>")
  .replace('<script src="app.js"></script>', "<script>\n" + js + "\n</script>");
if (html.includes('href="style.css"') || html.includes('src="app.js"'))
  throw new Error("embed failed: external reference remains");
fs.writeFileSync(path.resolve(__dirname, "../gameHtml.js"),
  "export default " + JSON.stringify(html) + ";\n");
console.log("gameHtml.js regenerated,", html.length, "chars");
