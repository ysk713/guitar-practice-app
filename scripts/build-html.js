// web/guitar-practice.html（Web版と共通のページ）から、アプリに埋め込む src/guitarHtml.js を作る。
// 使い方: npm run build:html
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
let page = fs.readFileSync(path.join(root, 'web/guitar-practice.html'), 'utf8');

// アプリ向けの文言に差し替え
const swaps = [
  ['>このブラウザに保存中<', '>この端末に保存中<'],
  [
    /\$\('micMsg'\)\.textContent='[^']*'/,
    "$('micMsg').textContent='マイクを使えませんでした。iPhoneの「設定」→「ギター練習」でマイクをオンにしてから、もう一度押してください。'",
  ],
];
for (const [from, to] of swaps) {
  const before = page;
  page = page.replace(from, to);
  if (page === before) throw new Error('置換できませんでした: ' + from);
}

// iOSのマナーモードでも音が出るように、音声セッションを設定（iOS 17以降）
const audioSession = `<script>
(function(){var s=navigator.audioSession;if(!s)return;
try{s.type='playback'}catch(e){}
var gum=navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
if(gum)navigator.mediaDevices.getUserMedia=function(c){try{s.type='play-and-record'}catch(e){}return gum(c)};
})();
</script>`;

const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no">
<style>html{-webkit-text-size-adjust:100%}body{margin:0;-webkit-tap-highlight-color:transparent}img{max-width:100%}[hidden]{display:none!important}</style>
${audioSession}
</head><body>
${page}
</body></html>`;

const out = '// 自動生成ファイル。直接編集せず web/guitar-practice.html を直して npm run build:html を実行してください。\n' +
  'export default ' + JSON.stringify(html) + ';\n';
fs.writeFileSync(path.join(root, 'src/guitarHtml.js'), out);
console.log('src/guitarHtml.js を生成しました (' + Math.round(out.length / 1024) + ' KB)');
