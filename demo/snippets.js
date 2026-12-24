// The code of "Put the rack on your own page" for the choices made, one text for each way a page is made. No imports: the
// panel and a test read it, and the files in examples/ hold the same text at the usual choices.
const SITE = "https://johnmorrisdotca.github.io/jarajara/";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/jarajara@1/dist/element-define.js";
const DEFINE = "@johnmorrisdotca/jarajara/element/define";
const TITLES = { en: "Jarajara rack of tiles", ja: "ジャラジャラの牌立て" };

/** The frame's width, and its height at each size of tile, in pixels. */
export const WIDTH = 720;
export const HEIGHTS = { small: 120, medium: 142, large: 142 };

export const USUAL = { tiles: "234m567p3456s11z77z", size: "medium", design: "jarajara", cloth: "green", lang: "en" };

/** The rack's attributes for these choices: the design and the language are written only when they are not the usual ones. */
export function rackAttributes({ tiles, size, design, cloth, lang }) {
  return {
    tiles,
    size,
    cloth,
    ...(design === "jarajara" ? {} : { design }),
    ...(lang === "ja" ? { lang } : {}),
  };
}

/** The embed page's address for these choices: `base` is "" for this site's own copy. */
export function embedAddress(choices, base = SITE) {
  return `${base}embed/?${new URLSearchParams(rackAttributes(choices))}`;
}

const escaped = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/** The attributes as the lines of an object in code. */
const object = (choices, pad) =>
  Object.entries(rackAttributes(choices))
    .map(([name, value]) => `${pad}${name}: ${JSON.stringify(value)},`)
    .join("\n");

const html = (choices) => `<script type="module" src="${CDN}"></script>
<jarajara-rack ${Object.entries(rackAttributes(choices))
  .map(([name, value]) => `${name}="${escaped(value)}"`)
  .join(" ")}></jarajara-rack>`;

const module = (choices) => `import "${DEFINE}";

const rack = document.createElement("jarajara-rack");
for (const [name, value] of Object.entries({
${object(choices, "  ")}
}))
  rack.setAttribute(name, value);
document.querySelector("#hand")!.append(rack);`;

const react = (choices) => `import "${DEFINE}";
import { createElement } from "react";

export function Hand() {
  return createElement("jarajara-rack", {
${object(choices, "    ")}
  });
}`;

const vue = (choices) => `import "${DEFINE}";
import { createApp, h } from "vue";

createApp({
  render: () => h("jarajara-rack", {
${object(choices, "    ")}
  }),
}).mount("#hand");`;

const iframe = (choices, base) =>
  `<iframe src="${escaped(embedAddress(choices, base))}" title="${TITLES[choices.lang]}" width="${WIDTH}" height="${HEIGHTS[choices.size]}" style="border:0;max-width:100%" loading="lazy"></iframe>`;

const KINDS = { html, module, react, vue, iframe };

export const snippet = (kind, choices, base) => KINDS[kind](choices, base);
