# 真夜中のアクアリウム / *Midnight Aquarium*

スマートフォン（**横向き**）とPCの両方で遊べる、横長画面のHTML恋愛シミュレーションです。
閉館内定の渚崎マリンパーク・アクアリウム。夜間警備の夏バイトを始めたカイは、夜ごと館に通う3人の少女の誰かと、**一夜限りの「深夜開館」** を企てます。

A landscape-oriented HTML visual novel for smartphone & PC. At an aquarium about to close forever, spend one last summer staging a single night of "Midnight Aquarium" — with one of three girls.

---

## 遊び方 / How to Play

1. `index.html` をブラウザで開くだけ（サーバー不要・オフラインでも動作）。
2. **スマホは横向きにしてください**（縦持ちでは「横向きにして」ガイドが表示されます）。
3. タイトル画面で **はじめから / つづきから**。画面タップ（Space / Enter）で文章を送ります。
   - **AUTO** 自動送り / **SKIP** 既読高速送（選択肢で停止）/ **LOG** バックログ / **MENU** メニュー
4. 選択肢で好感度が変動（右上 ♥ ゲージ）。章末のゲートで GOOD / NORMAL / BAD が決まります。プロローグ後にヒロイン選択 → 各CH1〜CH3 → 結末（計9エンディング）。

## 要件と実装の対応 / Requirements

| 要件 | 実装 |
|---|---|
| 作業フォルダ | 新規 `midnight-aquarium/`（前作 `tonight-on-the-rooftop/` とは完全に独立。保存データキーも `maq_` 接頭辞で分離済み） |
| タイトル | 『真夜中のアクアリウム』 / "Midnight Aquarium" |
| 横長画面（スマホ対応） | 横画面前提のフルブリードレイアウト（会話帯・選択肢・HUDすべて横長最適化）。縦持ちスマホには回転ガイド表示。PCはウィンドウ全面 |
| ライブラリはネットから取得 | GSAP 3.12.5（jsDelivr CDN）、Google Fonts（Zen Maru Gothic / Playfair Display）。CDN失敗時もCSSフォールバックで正常動作 |
| 画像(png)差し替え | `assets/images/` の同名PNGを上書きするだけ（下表）。パス管理は `data/images.js`、欠落時は自動フォールバック |
| サウンド On/Off | WebAudio合成BGM 5曲＋効果音（音声ファイル不要）。タイトル/HUDのサウンドボタンで全音声を一括ON・OFF、MENU→設定で BGM / 環境音 / 効果音を個別設定 |
| 日本語 / English | 全UI・全シナリオ（270ノード）日英バイリンガル。OS言語で自動判定、設定で手動切替 |
| ローカルセーブ | localStorage（オートセーブ＋スロット3枠）＋JSONエクスポート/インポート |

## ヒロイン / Heroines

| | |
|---|---|
| **潮波 ねる / Neru Shionami**（#35e0b8） | 飼育員見習い兼ダイバー。「魚は嘘をつかない」。閉館発表の日も淡々と餌をやる、背中の女。 |
| **九条 詩 / Utai Kujou**（#ff7ac6） | 元ローカルアイドル。消灯後の館で誰にも聞かれぬ案内マイクを吹き込む。「声だけが、私の証明」 |
| **塩谷 叶恵 / Kanae Shioya**（#5b8cff） | 閉館運営側の調査インターン。データで水族館の終わりを正当化しに来た、数字と矛盾の騎士。 |

## 画像の差し替え方 / Swapping the Artwork

`assets/images/` の同名PNGを自作画像に上書き → リロードするだけ。読み込み失敗時はグラデーションにフォールバックし、ゲームは止まりません。

| フォルダ | ファイル | 推奨寸法 |
|---|---|---|
| `assets/images/bg/` | `title_night` `hall_day` `hall_night` `tank_corridor` `whale_tank` `jelly_hall` `backyard` `office` `shore_day` `shore_night` `shore_rain` `street_night` `festival_night`（13枚） | 1280×720 |
| `assets/images/character/` | `neru_* / utai_* / kanae_*` × 5表情 `normal / smile / sad / shock / blush`（15枚） | 800×1400 透過PNG |
| `assets/images/cg/` | `<キャラ>_end_good / _end_normal / _end_bad`（9枚） | 1280×720 |
| `assets/images/ui/` | `save_placeholder` | 240×160 |

## シナリオ編集 / キャラ追加

`data/story-common.js`（共通）＋ `js/story/char_*.js`（各ルート）のプレーンJS辞書。
ノードは `{ text:{ja,en}, next|choices|gate|end, bg, bgm, speaker, scene, chapterTitle, effect }`。
キャラ追加は新ファイルで `window.STORY.characters.*` とノードを登録し、`index.html` に `<script>` を1行、`js/engine.js` の `order` 配列にIDを追加。
編集後は `node tools/validate.js`（接続・アセットキー・好感度ゲートDP）と `node tools/smoke.js`（エンジン起動）を通してください。

## 保存データ / Save Data

この端末（ブラウザ）の localStorage（`maq_auto` `maq_slot_0..2` `maq_config` `maq_clear`）。外部送信はありません。セーブメニューの JSON書き出し/読込 でファイル退避も可能（`aquarium-save.json`）。

## ファイル構成

```
midnight-aquarium/
├─ index.html            … エントリ（横長レイアウト・回転ガイド）
├─ css/style.css
├─ js/engine.js          … VNエンジン（進行・セーブ・サウンド・i18n）
├─ js/i18n.js            … UI文言 日/英
├─ data/images.js        … 画像差し替えマップ
├─ data/story-common.js  … 共通ルート（プロローグ）
├─ js/story/char_neru.js … 潮波ねるルート
├─ js/story/char_utai.js … 九条詩ルート
├─ js/story/char_kanae.js… 塩谷叶恵ルート
├─ assets/images/…       … 差し替え可能PNG（プレースホルダ38枚同梱）
└─ tools/                … node tools/validate.js / node tools/smoke.js
```

© 自作同人利用可。コード・テキストは自由に改造して構いません（サードパーティ: GSAP = MIT, Google Fonts = SIL OFL）。
