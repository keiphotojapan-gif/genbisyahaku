---
name: "現美写博 — Contemporary Photography Museum"
description: "Continuous architectural photography museum on unified dark earth-charcoal (#171715), warm stone (#ECEAE3), hairline grids (#41413B), and vermilion accent (#FA553B)."
---

## Overview

**現美写博 (GENBI SHAHAKU — CONTEMPORARY PHOTOGRAPHY MUSEUM)** は、「世界を、写真で展示する。」を掲げる次世代型オンライン写真美術館の統合デザインシステムである。

サイト全体を一つの連続した建築空間として構成する。従来の「白セクション／黒セクション」の分断やカード枠の羅列を排し、全画面・全セクションを共通の極深色チャコール（`#171715`）と1pxの建築的ガイドライン（`#41413B`）で貫通させる。巨大なゴシック体（`Noto Sans JP` Bold）のタイトル、静謐な明朝体（`Noto Serif JP`）の解説、そして等幅フォント（`IBM Plex Mono`）の展示座標・EXIFデータが、スクロールと同期した60fpsのマスク表示・視差・3D光学カメラ演出によって有機的に接続される。

- **禁止事項 (Do's and Don'ts):**
  - ヒーロー・展示・フッター間での背景色の急激な明暗切り替え（`#FFFFFF` ↔ `#000000`）や、独立したボックス・カードの羅列を禁止する。
  - 写真展示領域の角丸は常に `0px`（`rounded-photo`）とし、写真本来のアスペクト比を尊重し、無理なトリミングを行わない。
  - RAW現像・画像加工・フィルター・色調補正などの写真編集機能は一切設けない。
  - 装飾的なグラデーションテキスト、ドロップシャドウの乱用、意味のない装飾バッジは使用しない。

## Colors

色彩設計は、作品の色彩を際立たせるための統一された無彩色・建築的石材トーンを基盤とする。すべての画面・セクションで統一グラウンド `#171715`（`dark-surface` / `light-surface`）を基調とし、微細な奥行きに `#121210`（`surface-container-low`）と `#1F1F1C`（`surface-container`）を用いる。文字は暖かみのある石白色 `#ECEAE3`（`on-surface`）と補助グレー `#AAA9A1`（`on-surface-variant`）、境界線は `#41413B`（`outline`）。アクセントカラー `#FA553B`（`accent-red`、文字色は `#171715` `on-accent-red`）は展示番号、選択状態、主要アクションに厳格に限定する。

```yaml
colors:
  accent-red: "#FA553B"
  on-accent-red: "#171715"
  secondary-gray: "#AAA9A1"
  border-gray: "#41413B"
  light:
    primary: "#ECEAE3"
    on-primary: "#171715"
    surface: "#171715"
    on-surface: "#ECEAE3"
    surface-container: "#1F1F1C"
    on-surface-container: "#ECEAE3"
    surface-container-low: "#121210"
    on-surface-variant: "#AAA9A1"
    outline: "#41413B"
    outline-strong: "#ECEAE3"
  dark:
    primary: "#ECEAE3"
    on-primary: "#171715"
    surface: "#171715"
    on-surface: "#ECEAE3"
    surface-container: "#1F1F1C"
    on-surface-container: "#ECEAE3"
    surface-container-low: "#121210"
    on-surface-variant: "#AAA9A1"
    outline: "#41413B"
    outline-strong: "#ECEAE3"
```

## Typography

建築的な存在感を持つ太いゴシック体（`Noto Sans JP` Bold）の巨大タイポグラフィと、高級写真集のような品格を持つ明朝体（`Noto Serif JP`）の見出し、グロテスク欧文（`Inter`）、そして等幅フォントによる極小の撮影データ（`IBM Plex Mono`）を組み合わせ、全画面で統一された文字組みを実現する。

- 巨大ディスプレイ見出し: **Noto Sans JP** (Bold 700)
- エディトリアル見出し: **Noto Serif JP** (500–600)
- 欧文見出し・ラベル: **Inter** (400–500)
- 日本語本文: **Noto Sans JP** (400–500)
- 展示番号・座標・撮影データ: **IBM Plex Mono** (400)

```yaml
typography:
  display-xl:
    fontFamily: "Noto Sans JP"
    fontSize: 144px
    fontWeight: 700
    lineHeight: 144px
    letterSpacing: -3px
  display-xl-mobile:
    fontFamily: "Noto Sans JP"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-lg:
    fontFamily: "Noto Sans JP"
    fontSize: 96px
    fontWeight: 700
    lineHeight: 104px
    letterSpacing: -2px
  display-lg-mobile:
    fontFamily: "Noto Sans JP"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Noto Serif JP"
    fontSize: 48px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Noto Serif JP"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Noto Serif JP"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Noto Serif JP"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  editorial-lg:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: 1px
  editorial-lg-mobile:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0.5px
  editorial-sm:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 2px
  body-lg:
    fontFamily: "Noto Sans JP"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0.2px
  body-md:
    fontFamily: "Noto Sans JP"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.2px
  body-sm:
    fontFamily: "Noto Sans JP"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.2px
  label-lg:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 1.5px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.8px
  mono-md:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "IBM Plex Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.5px
```

## Layout & Spacing

PCでは12カラムグリッド、タブレットでは8カラムグリッド、スマートフォンでは4カラムグリッドを採用する。基本スペーシングは `4, 8, 12, 16, 24, 32, 48, 64, 96, 128px` の建築的スケールに従う。意図的なグリッドからの逸脱、非対称配置、写真の重なり、広い余白、画面外へ続くタイポグラフィを積極的に活用し、美術館の展示空間のような奥行きを生み出す。

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  base: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
  4xl: 96px
  5xl: 128px
```

## Elevation & Depth

奥行きはドロップシャドウではなく、**1pxの極細な建築的ライン（`border-light-outline dark:border-dark-outline`）**、**無彩色のサーフェス階調（Museum White ↔ Primary White / Primary Black ↔ Surface Gray）**、および**写真の重なりと余白によるレイヤー構造**によって表現する。

## Shapes

写真展示領域は一切の角丸を排した `0px`（`rounded-photo`）を厳守し、額縁や印画紙のエッジをそのまま見せる。一方、操作UI（入力欄・ボタン）には視認性と操作性のために `4〜8px`、モーダルダイアログには `12〜16px` の控えめな角丸を適用する。

```yaml
rounded:
  photo: 0px
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

すべてのモーションは `cubic-bezier(0.22, 1, 0.36, 1)` を基本イージングとし、60fps〜120Hzの滑らかな挙動を想定する。操作を阻害せず、`prefers-reduced-motion` によるモーション軽減・無効化に対応する。

```yaml
motion:
  button-press:
    duration: 120ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  hover-reveal:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  menu-expand:
    duration: 320ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  modal-enter:
    duration: 400ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  shared-element-expand:
    duration: 600ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  room-transition:
    duration: 800ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  cinematic-intro:
    duration: 1200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **トーン:** 静謐で知性的、誇張や煽り文句を排した美術館キュレーターの語り口。
- **表記ルール:** 日本語を基本とし、英語副題や展示番号（`EX-001`, `ARCHIVE #4092`）、EXIF数値（`35mm / f/2.8 / 1/500s / ISO 100`）は半角英数字・等幅フォントで統一する。
- **アクションラベル:** 「鑑賞する」「展示室へ入る」「コレクションに保存」など、美術館での体験に即した動詞句を用いる。

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
