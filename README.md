# ギター練習（iPhoneアプリ）

コードチェンジ練習・スケール/TAB譜・曲のコード進行・マイクチューナー・練習ログをまとめたギター練習アプリです。
Expo（React Native）で作っていて、練習画面は Web 版と同じ `web/guitar-practice.html` を WebView で表示しています。

## まず iPhone で動かす（Mac 不要・無料）

1. iPhone に App Store から **Expo Go** を入れる
2. パソコン（Windows / Mac どちらでも可）に [Node.js](https://nodejs.org/) の LTS 版を入れる
3. このリポジトリを取得して起動する
   ```bash
   git clone <このリポジトリのURL>
   cd guitar-practice-app
   npm install
   npm start
   ```
4. 画面に出る QR コードを iPhone の**カメラ**で読み取る → Expo Go でアプリが開く
   - パソコンと iPhone は同じ Wi-Fi につなぐ（つながらないときは `npx expo start --tunnel`）
5. チューナー画面で「マイクをオン」→ マイクの許可を「OK」

## ホーム画面に置ける本物のアプリにする

Expo Go なしで使うには、Apple Developer Program（年 99 ドル）への登録が必要です。Mac は不要で、ビルドは Expo のクラウド（EAS）で行います。

```bash
npx eas-cli@latest login          # Expo アカウント（無料）でログイン
npx eas-cli@latest build -p ios --profile production
npx eas-cli@latest submit -p ios  # TestFlight に送る → iPhone の TestFlight アプリから入れる
```

`app.json` の `ios.bundleIdentifier`（今は `com.example.guitarpractice`）は、自分だけの名前（例：`com.<自分の名前>.guitarpractice`）に変えてからビルドしてください。

## 画面を直すとき

- 練習画面の本体は `web/guitar-practice.html`
- 直したら `npm run build:html` で `src/guitarHtml.js` を作り直す（`npm start` のときも自動で実行されます）

## 注意

- 練習ログと登録した曲は **iPhone 本体の中** に保存されます（アプリを削除すると消えます）。Web 版（claude.ai）との同期はまだしていません。
- iOS 17 より前の iPhone では、マナーモード中にメトロノームの音が出ないことがあります。
