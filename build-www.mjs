// web/guitar-practice.html（claude.ai の Web 版と同じページ）から、アプリに入れるファイル一式（www/）を作る。
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "www");
let page = fs.readFileSync(path.join(here, "web/guitar-practice.html"), "utf8");

// アプリ向けの文言に差し替える
const swaps = [
  [">このブラウザに保存中<", ">この端末に保存中<"],
  [
    /\$\('micMsg'\)\.textContent='[^']*'/,
    "$('micMsg').textContent='マイクを使えませんでした。iPhoneの「設定」でマイクの使用を許可してから、もう一度押してください。'",
  ],
];
for (const [from, to] of swaps) {
  const before = page;
  page = page.replace(from, to);
  if (page === before) throw new Error("置き換えられませんでした: " + from);
}

// マナーモードでも音が出るように、音声の種類を「再生」にする（iOS 17 以降）。マイクを使うときは「再生と録音」
const audioSession = `<script>
(function(){var s=navigator.audioSession;if(!s)return;
try{s.type='playback'}catch(e){}
var md=navigator.mediaDevices;if(!md||!md.getUserMedia)return;var gum=md.getUserMedia.bind(md);
md.getUserMedia=function(c){try{s.type='play-and-record'}catch(e){}return gum(c)};
})();
</script>`;

const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="ギター練習">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="theme-color" content="#3a2219">
<link rel="apple-touch-icon" href="icon.png">
<style>html{-webkit-text-size-adjust:100%}body{margin:0;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}input{-webkit-user-select:text;user-select:text}img{max-width:100%}[hidden]{display:none!important}</style>
${audioSession}
</head><body>
${page}
</body></html>`;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
// ホーム画面に追加したときのアイコン（Web 公開版で使う）
fs.copyFileSync(path.join(here, "ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png"), path.join(out, "icon.png"));
console.log(`www/index.html を作りました（${Math.round(html.length / 1024)} KB）`);
