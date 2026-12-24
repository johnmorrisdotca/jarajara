// Builds the static demo for GitHub Pages into ./site: the pages of demo/ with the family's header and footer and the page
// frame, the family's stylesheet, Jarajara's own, the page's script and the compiled library beside it.
import { appendFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import process from "node:process";

import { familyCssPath } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";

import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "jarajara";
const ALT = "Jarajara: the Turtle, a mahjong solitaire layout of the package's own tiles, a few pairs taken.";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Crect x='24' y='12' width='52' height='72' rx='7' fill='%23d9c59b'/%3E%3Crect x='28' y='10' width='50' height='70' rx='7' fill='%23fffdf6'/%3E%3Ctext x='53' y='62' font-size='42' font-weight='700' text-anchor='middle' fill='%23b2302f'%3E中%3C/text%3E%3C/svg%3E";

const uses = [
  `import { generateAwase } from "@johnmorrisdotca/jarajara/awase";`,
  `generateAwase(15, "medium", 12345)  // the Turtle, 144 tiles, clearable`,
  `freePairs(geometry, cells, "group")  // what may be taken now`,
  `checkAwase(15, givens, answer)  // { ok: true }`,
  `layoutSvg(15, cells, { showFree: true, cloth: "green" })  // the layout, drawn`,
  `tileSvg("F")  // one tile: the red dragon`,
  `tileBackSvg("bamboo")  // its back`,
  `findFace("three circles")  // a tile by its name; readTiles("123m456p11z") for a hand`,
  `sortSlots(layout, ["x", "y", "z"])  // a layout's slots, by where they lie`,
  `<script type="module" src=".../element-define.js">  then <jarajara-tile>, <jarajara-rack>, <jarajara-layout> ...`,
];
const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const HEADER = {
  en: {
    name: "Jarajara ジャラジャラ",
    what: "Mahjong tiles and solitaire",
    description: "Play the matching solitaire and try the tiles.",
  },
  ja: {
    name: "ジャラジャラ Jarajara",
    what: "麻雀牌と麻雀ソリティア",
    description: "牌を合わせる一人遊びと、麻雀牌の表示を試せます。",
  },
};
const BUILDER_HEADER = {
  en: { name: "Jarajara ジャラジャラ", what: "Embed builder", description: "Choose tiles and copy the code for your page." },
  ja: {
    name: "ジャラジャラ Jarajara",
    what: "埋め込みコードの作成",
    description: "牌を選んで、ページに入れるコードをコピーできます。",
  },
};
const API_HEADER = {
  en: {
    name: "Jarajara ジャラジャラ",
    what: "API reference",
    description: "Every export of the Jarajara package, made from the source.",
  },
  ja: {
    name: "ジャラジャラ Jarajara",
    what: "API リファレンス（英語）",
    description: "パッケージのすべてのエクスポートを、ソースから作っています。",
  },
};
const credits = () =>
  pageCreditsHtml(
    {
      en: [
        "Jarajara draws its own tiles (MIT). The riichi tiles are FluffyStuff's (public domain), and the sounds are from Kenney's Casino Audio (CC0).",
      ],
      ja: [
        "Jarajara の標準の牌は独自の絵です（MIT）。リーチ牌は FluffyStuff 作（パブリックドメイン）、音は Kenney の Casino Audio（CC0）です。",
      ],
    },
    { href: "https://github.com/johnmorrisdotca/jarajara/blob/main/CREDITS.md" },
  );
const PARTS_SCRIPTS = `<script type="module" src="kazoku-parts.js"></script>
    <script type="module" src="page-frame.js"></script>`;
const filled = (html, frame) => html.replace(/<!--frame:([a-z]+)-->/g, (_match, key) => frame[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
cpSync(familyCssPath(), "site/family.css");
// The light theme's muted text needs more contrast on the page. The dark theme has more specific selectors.
appendFileSync("site/family.css", "\n:root { --muted: #646961; }\n");

const parts = {
  "<!--family:head-->": familyHead({
    id,
    title: "Jarajara ジャラジャラ — Mahjong tiles and mahjong solitaire",
    description:
      "Play Awase, the mahjong matching solitaire, and see the tiles, racks, layouts and tables Jarajara draws on any page. Jarajara is the open-source mahjong tile library it is built on, in English and Japanese.",
    ogTitle: "Jarajara ジャラジャラ — Mahjong tiles and mahjong solitaire",
    ogDescription:
      "Take the tiles away two at a time, two that match and that are both free, until the layout is clear.",
  }),
  "<!-- family:thumbnail -->": thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT }),
  "<!-- family:header -->": familyHeader({
    id,
    links: [
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  "<!-- family:unreviewed -->": familyUnreviewed({ id }),
  "<!-- page:uses -->": uses.map((line) => `<li><code>${escapeHtml(line)}</code></li>`).join("\n            "),
  "<!-- family:footer -->": familyFooter({ id }),
  "<!-- family:script -->": `<script>${FAMILY_SCRIPT}</script>`,
};
let page = readFileSync("demo/index.html", "utf8");
for (const [mark, part] of Object.entries(parts)) {
  if (!page.includes(mark)) throw new Error(`demo/index.html has no ${mark}`);
  page = page.replace(mark, () => part);
}
writeFileSync("site/index.html", filled(page, { header: pageHeaderHtml(HEADER), credits: credits() }));
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  filled(apiPage({ id, name: "Jarajara", icon: ICON }), { header: pageHeaderHtml(API_HEADER), credits: credits() }),
);

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Jarajara ジャラジャラ — Mahjong tiles and mahjong solitaire · Embed builder",
    description: "Arrange mahjong tiles, preview them and copy the embed code.",
  }),
  builderHeader: familyHeader({
    id,
    links: [
      { href: "./", say: "toGallery" },
      { href: "docs/index.html", say: "pageDocs" },
      { href: "api.html", say: "pageApi" },
    ],
  }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: `<script>${FAMILY_SCRIPT}</script>
    ${PARTS_SCRIPTS}`,
};
writeFileSync(
  "site/builder.html",
  filled(
    readFileSync("demo/builder.html", "utf8").replace(
      /<!-- ?family:([A-Za-z]+) ?-->/g,
      (_match, key) => builderParts[key],
    ),
    { header: pageHeaderHtml(BUILDER_HEADER), credits: credits() },
  ),
);

// The embed page carries the small credit line.
writeFileSync(
  "site/embed/index.html",
  filled(readFileSync("site/embed/index.html", "utf8"), {
    credits: pageCreditsHtml(
      { en: ["Tiles from the Jarajara package (MIT)."], ja: ["Jarajara パッケージの麻雀牌です（MIT）。"] },
      { href: "https://johnmorrisdotca.github.io/jarajara/", embed: true },
    ),
  }),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// "Put the rack on your own page": Kazoku UI's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");
