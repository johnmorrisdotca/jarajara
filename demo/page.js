// The demo page's script: the language the header's chooser picks, the cloth the header's patches choose, and each panel.
import "./dist/element-define.js";
import { initBacks } from "./backs.js";
import { initChallenges } from "./challenges.js";
import { initDesigns } from "./designs.js";
import { mountPanel } from "./embed-panel.js";
import { initLayouts } from "./layouts.js";
import { initPlay } from "./play.js";
import { initRack } from "./rack.js";
import { initSounds } from "./sounds.js";
import { initTable } from "./tableDemo.js";
import { initTile } from "./tile.js";
import { initViewers } from "./viewers.js";
import { WORDS } from "./words.js";

const listeners = [];
// `familyLanguage` is the family's shared script, loaded before this one.
const language = globalThis.familyLanguage({
  id: "jarajara",
  words: WORDS,
  onChange: (lang) => {
    docsLink(lang);
    listeners.forEach((listen) => {
      listen(lang);
    });
  },
});
const ctx = {
  word: (key) => language.word(key),
  lang: () => language.lang,
  onLang: (listen) => listeners.push(listen),
  /** Every element that wears a cloth takes the one the header's patches choose, and keeps it as they change. */
  cloth(elements) {
    const wear = () => {
      const name = document.documentElement.dataset.cloth ?? "green";
      for (const element of elements) element.setAttribute("cloth", name);
    };
    wear();
    document.addEventListener("family-cloth", wear);
  },
};

/** Whether the elements make their sounds: off until pressed, and remembered. Every element listed takes the `sound` attribute. */
const SOUND_KEY = "jarajara.sound";
const sound = { on: false, targets: [], listeners: [] };
try {
  sound.on = localStorage.getItem(SOUND_KEY) === "on";
} catch {
  /* A browser that keeps nothing starts silent. */
}
sound.apply = () => {
  for (const element of sound.targets) element.toggleAttribute("sound", sound.on);
  for (const listen of sound.listeners) listen(sound.on);
};
sound.set = (on) => {
  sound.on = on;
  try {
    localStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    /* Not remembered; still switched. */
  }
  sound.apply();
};
ctx.sound = sound;
/** Elements that make their sounds when the page's Sound is on. */
ctx.soundy = (elements) => {
  sound.targets.push(...elements);
  sound.apply();
};

/** A `<pre class="snippet">`'s text, set. */
ctx.show = (id, text) => {
  document.getElementById(id).textContent = text;
};

/** The parts of the Tiles tab: one at a time, and a link to anything inside a part (`#rack-panel`) opens it. */
function initParts() {
  const picks = [...document.querySelectorAll("#parts [data-part]")];
  const panes = new Map(picks.map((pick) => [pick.dataset.part, document.getElementById(`pane-${pick.dataset.part}`)]));
  const select = (name) => {
    for (const pick of picks) {
      const on = pick.dataset.part === name;
      pick.setAttribute("aria-pressed", String(on));
      panes.get(pick.dataset.part).hidden = !on;
    }
  };
  for (const pick of picks) pick.addEventListener("click", () => select(pick.dataset.part));
  const open = () => {
    const found = document.getElementById(location.hash.slice(1));
    const pane = found?.closest(".pane");
    if (!pane) return;
    select(pane.id.replace(/^pane-/, ""));
    found.scrollIntoView();
  };
  select("tiles");
  open();
  // `?tabs=all` lays the page's tabs and every part out one under another, for a browser test or a printout.
  if (new URLSearchParams(location.search).get("tabs") === "all") {
    for (const page of document.querySelectorAll(".fam-page:not(#more)")) page.hidden = false;
    for (const pane of panes.values()) pane.hidden = false;
  }
  window.addEventListener("hashchange", open);
}

const follow = mountPanel(ctx.word);
ctx.dealt = follow;

initPlay(ctx);
initParts();
initTile(ctx);
initRack(ctx);
initViewers(ctx);
initBacks(ctx);
initLayouts(ctx);
initTable(ctx);
initDesigns(ctx);
initSounds(ctx);
initChallenges(ctx);

function docsLink(lang) {
  for (const link of document.querySelectorAll('header [data-say="pageDocs"]'))
    link.setAttribute("href", lang === "ja" ? "docs/ja/index.html" : "docs/index.html");
}
docsLink(language.lang);
