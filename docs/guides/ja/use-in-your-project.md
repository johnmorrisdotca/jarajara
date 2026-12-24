---
title: プロジェクトで使う
section: how-to
order: 6
description: スクリプトタグ、iframe、Vite、React、Vue、TypeScript、Node の例です。どれもテスト済みで、そのままコピーできます。
---

下の例はどれもリポジトリ内のファイルです。変更を取り込む前に、配布用にパックしたパッケージで動作を確認しているので、そのままコピーして使えます。

## スクリプトタグ

CDN のモジュールを一つ読み込むだけで、どのページでもタグが使えます。`@1` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tiles</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-rack tiles="234m567p3456s11z77z" size="medium" cloth="green"></jarajara-rack>
```

## iframe

スクリプトを使えないページ向けです。フレームには何も保存されません。大きさは、中サイズの牌14枚と、その下のクレジット表示が収まる大きさです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tiles</title>
<iframe src="https://johnmorrisdotca.github.io/jarajara/embed/?tiles=234m567p3456s11z77z&amp;size=medium&amp;cloth=green" title="Jarajara rack of tiles" width="720" height="142" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

パッケージをインストールし、次の2つのファイルを同じ場所に置いて `vite` を実行します。

```html
<!doctype html>
<meta charset="utf-8">
<title>Tiles</title>
<div id="hand"></div>
<script type="module" src="./main.ts"></script>
```

```ts no-run
import "@johnmorrisdotca/jarajara/element/define";

const rack = document.createElement("jarajara-rack");
for (const [name, value] of Object.entries({
  tiles: "234m567p3456s11z77z",
  size: "medium",
  cloth: "green",
}))
  rack.setAttribute(name, value);
document.querySelector("#hand")!.append(rack);
```

## React

コンポーネントと、それを表示するエントリーファイルです。ページには `<div id="hand"></div>` を置き、`main.tsx` を読み込みます。

```tsx
import "@johnmorrisdotca/jarajara/element/define";
import { createElement } from "react";

export function Hand() {
  return createElement("jarajara-rack", {
    tiles: "234m567p3456s11z77z",
    size: "medium",
    cloth: "green",
  });
}
```

```tsx
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Hand } from "./Hand";

createRoot(document.querySelector("#hand")!).render(createElement(Hand));
```

## Vue

```ts no-run
import "@johnmorrisdotca/jarajara/element/define";
import { createApp, h } from "vue";

createApp({
  render: () => h("jarajara-rack", {
    tiles: "234m567p3456s11z77z",
    size: "medium",
    cloth: "green",
  }),
}).mount("#hand");
```

## TypeScript と Node

型定義はパッケージに含まれています。牌を配る処理や解答の確認は、ウェブページがなくても動きます。

```ts no-run
import { freePairs, geometryOf, layoutFor } from "@johnmorrisdotca/jarajara";
import { type AwaseDeal, generateAwase } from "@johnmorrisdotca/jarajara/awase";

const deal: AwaseDeal = generateAwase(15, "medium", 12345);
const geometry = geometryOf(layoutFor(15)!);
console.log(geometry.layout.slots.length, freePairs(geometry, deal.givens, "group").length > 0);
```

```js no-run
import { checkAwase, generateAwase } from "@johnmorrisdotca/jarajara/awase";

const deal = generateAwase(15, "medium", 12345);
console.log(checkAwase(15, deal.givens, deal.solution).ok);
```
