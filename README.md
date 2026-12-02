# PaceDeck Timer

プレゼン・授業用の区間タイマー。

## 使う

**https://pacedeck-timer.github.io/** を iPhone の Safari で開き、共有ボタンから「ホーム画面に追加」すると、アプリとして使えます。PC ではブラウザでそのまま使えます。

<img src="pacedeck-timer-qr.png" alt="https://pacedeck-timer.github.io/ のQRコード" width="200">

これまでの変更は [CHANGELOG.md](CHANGELOG.md) にまとめています。

## 作り

元になるファイルは `pacedeck.html` の1つだけで、そこから各版を作ります。

| 版 | 場所 | 使い方 |
| --- | --- | --- |
| ホーム画面アプリ（iPhone など） | `docs/` | このフォルダを GitHub Pages などで公開し、Safari で開いて「ホーム画面に追加」 |
| Windows アプリ | `pacedeck-desktop/` | 中の README を参照 |
| Web 版（Claude のアーティファクト） | `pacedeck.html` | そのまま公開 |

## 変更したら

```bash
node build.mjs
```

`docs/` と `pacedeck-desktop/src/index.html` が作り直されます。`docs/` と `pacedeck-desktop/src/index.html` は直接編集しないでください。アイコンを変えたときは、先に `web-src/make-icons.ps1` を実行します。QRコードは `python web-src/make-qr.py` で作り直せます。

## 途中で閉じても続きから

タイマーの状態は操作のたびに保存しています。時刻はスマホの時計を基準に数えるので、iPhone がアプリを裏で終了させても、開き直すと止まらずに続きから表示します。

- 離れている間に過ぎたベルは鳴らしません（3秒以上前のもの）。そのことは画面にメッセージで出します
- 開き直したあとは、画面を一度タップするまで音が出ません（ブラウザの決まり）。タップを促す表示が出ます
- 画面を消している間や、ほかのアプリを使っている間は、ベルは鳴りません

## マナーモード

iPhone の消音スイッチを入れると、ベルは鳴りません（チャイム・自分の音とも）。設定の「マナーモードでも鳴らす」をオンにすると、スイッチに関係なく鳴ります。初期値はオフです。この設定は Safari だけの機能なので、対応していないブラウザでは表示されません。
