---
title: Use it in your project
section: how-to
order: 6
description: A script tag, an iframe, Vite, React, Vue, TypeScript and Node, each as a tested example to copy.
---

Each example below is a file of the repository that is run against the packed package before a change is merged, so it can be copied as it is.

## A script tag

One module from a CDN adds the tags to any page. The `@1` is the major version.

```html
<!doctype html>
<meta charset="utf-8">
<title>Tiles</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js"></script>
<jarajara-rack tiles="234m567p3456s11z77z" size="medium" cloth="green"></jarajara-rack>
```

## iframe

For a page that allows no scripts. The frame stores nothing. Its size fits 14 medium tiles and the credit line under them.

```html
<!doctype html>
<meta charset="utf-8">
<title>Tiles</title>
<iframe src="https://johnmorrisdotca.github.io/jarajara/embed/?tiles=234m567p3456s11z77z&amp;size=medium&amp;cloth=green" title="Jarajara rack of tiles" width="720" height="142" style="border:0;max-width:100%" loading="lazy"></iframe>
```

## Vite

Install the package, then keep these two files side by side and run `vite`.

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

The component and the entry that mounts it. The page holds `<div id="hand"></div>` and loads `main.tsx`.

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

## TypeScript and Node

The package has its own types. Dealing and checking need no page.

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
