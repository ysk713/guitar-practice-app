# ギター練習（iPhone アプリ）

コードチェンジ練習・スケール/TAB譜・曲のコード進行・マイクチューナー・練習ログをまとめたギター練習アプリです。
claude.ai の Web 版と同じページ（`web/guitar-practice.html`）を [Capacitor](https://capacitorjs.com/) で包んでいます。
Mac がなくても、GitHub の Mac（GitHub Actions）で組み立てて TestFlight に送れます。

## すぐ使う（Web 版）

- https://ysk713.github.io/guitar-practice-app/ を iPhone の Safari で開き、共有ボタン →「ホーム画面に追加」でアプリのように使えます（マイクのチューナーも動きます）。
- 初回だけ、このリポジトリの Settings → Pages → Source を「GitHub Actions」にしてください（`.github/workflows/pages.yml` が公開します）。

## ファイル

| ファイル | 内容 |
|---|---|
| `web/guitar-practice.html` | 画面の本体（Web 版と共通） |
| `build-www.mjs` | 上のページからアプリに入れるファイル（`www/`）を作る。文言をアプリ向けに直し、マナーモードでも音が出る設定を足す |
| `capacitor.config.json` | アプリの ID（`io.github.ysk713.guitarpractice`）と名前 |
| `ios/` | Xcode のプロジェクト（`npx cap add ios` で作ったもの。マイクの許可・アイコン・iPhone 専用の設定を足してある） |
| `resources/icon.svg` | アイコンの元の絵 |
| `.github/workflows/ios.yml` | GitHub の Mac で組み立てて TestFlight に送る手順 |

画面を直したら `npm ci && npm run sync`（GitHub Actions でも毎回これを実行します）。

## TestFlight で iPhone に入れるまで

Apple Developer Program には登録済みの前提です。2 と 3 は「世界医療情報マップ」「ラップで国試」と同じ作業です。

### 1. App Store Connect にアプリを作る
- https://appstoreconnect.apple.com →「アプリ」→「＋」→「新規アプリ」
  - プラットフォーム: iOS ／ 名前: `ギター練習`（使われていれば少し変える）／ 主言語: 日本語
  - バンドル ID: `io.github.ysk713.guitarpractice`（一覧になければ、Certificates, Identifiers & Profiles の Identifiers で同じ ID を登録してから選ぶ）
  - SKU: `guitar-practice`（自由な文字列）

### 2. このリポジトリにシークレットを 4 つ登録する
シークレットはリポジトリごとなので、`ysk713/-` に登録したものと同じ値を、こちらにも登録します。
GitHub のこのリポジトリ →「Settings」→「Secrets and variables」→「Actions」→「New repository secret」

| 名前 | 中身 |
|---|---|
| `APPLE_TEAM_ID` | チーム ID（英数字10文字） |
| `ASC_KEY_ID` | App Store Connect API キーのキー ID |
| `ASC_ISSUER_ID` | 発行者 ID（Issuer ID） |
| `ASC_KEY_P8` | `.p8` ファイルの中身すべて（`-----BEGIN PRIVATE KEY-----` から最後の行まで） |

`.p8` ファイルが手元にない場合（一度しかダウンロードできません）は、App Store Connect →「ユーザとアクセス」→「統合」→「App Store Connect API」で、アクセス権 **Admin** のキーを新しく作ってください。

### 3. 組み立てて送る
- GitHub の「Actions」→「ios」→「Run workflow」→「App Store Connect（TestFlight）に送る」に印を付けて実行（20〜30分）
- App Store Connect の「TestFlight」にビルドが出たら（処理に十数分）、iPhone の TestFlight アプリから入れる

## 注意

- 練習ログと登録した曲は iPhone の中に保存されます（アプリを削除すると消えます）。claude.ai の Web 版とは同期しません。
- マナーモードでも音が出る設定は iOS 17 以降で効きます。
