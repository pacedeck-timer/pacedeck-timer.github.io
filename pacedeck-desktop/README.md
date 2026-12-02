# PaceDeck Timer（デスクトップ版）

プレゼン・授業用の区間タイマー。Tauri v2 で作った Windows アプリです。

## できること

- 区間ごとに時間を割り振ったタイマーを複数保存
- 自動で次へ／手動で次へ（手動では超過時間を数える）
- 余裕・押しの表示、このままの終了時刻
- 予鈴1回・区間終了2回・全体終了3回のベル（自分の音も可）
- **ミニ表示**：スライドの上に常に表示される小さな時計（ドラッグで移動、サイズ変更可）
- **どのアプリを操作中でも効くショートカット**

| キー | 動作 |
| --- | --- |
| Ctrl+Alt+S | 開始／一時停止（Ctrl+Alt+Space も、IMEが使っていなければ有効） |
| Ctrl+Alt+→ / ← | 次の区間／前の区間 |
| Ctrl+Alt+M | ミニ表示の表示／非表示 |

## ファイル構成

- `src/index.html` … 本体の画面（Web版と同じもの）
- `src/mini.html` … ミニ表示
- `src-tauri/src/lib.rs` … グローバルショートカット、ウィンドウを閉じたときの動作
- `src-tauri/tauri.conf.json` … ウィンドウ設定（ミニ表示は最前面・枠なし）

本体とミニ表示は Tauri のイベント（`pd-state` / `pd-cmd`）でやり取りします。

## 開発に必要なもの（Windows）

1. Microsoft C++ Build Tools（「C++ によるデスクトップ開発」）
2. Rust（rustup）
3. Node.js（入っています）

## 起動とビルド

フォルダのパスが長いとリンカが失敗します（Windowsの260文字制限）。その場合はビルド出力を短い場所に移します。

```bash
$env:CARGO_TARGET_DIR = "$env:LOCALAPPDATA\pacedeck-target"
```


```bash
npm install
npm run dev     # 開発用に起動
npm run build   # インストーラを作成（src-tauri/target/release/bundle/nsis/）
```
