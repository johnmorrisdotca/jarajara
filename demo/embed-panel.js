// The demo's "Put the rack on your own page": Kazoku UI's embed panel, filled with this rack's choices and code.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { embedAddress, HEIGHTS, snippet, USUAL, WIDTH } from "./snippets.js";

/** `word` is the page's own words in its language. The answer takes each hand dealt on the page, for the code. */
export function mountPanel(word) {
  const panel = document.getElementById("embed-panel");
  const rows = {
    size: document.getElementById("embed-size"),
    design: document.getElementById("embed-design"),
  };
  const choices = { ...USUAL };

  const now = () => ({
    ...choices,
    cloth: document.documentElement.dataset.cloth ?? "green",
    lang: document.documentElement.lang === "ja" ? "ja" : "en",
  });

  const refresh = () => {
    panel.setAttribute("lang", now().lang);
    for (const [key, row] of Object.entries(rows))
      for (const button of row.children) button.setAttribute("aria-pressed", String(button.dataset.value === choices[key]));
    for (const button of rows.design.children)
      button.textContent = word("designNames")?.[button.dataset.value] ?? button.dataset.value;
    panel.openHref = embedAddress(now(), "");
    panel.update();
  };

  for (const [key, row] of Object.entries(rows))
    for (const button of row.children)
      button.addEventListener("click", () => {
        choices[key] = button.dataset.value;
        refresh();
      });

  panel.generate = ({ kind, preview }) => snippet(kind, now(), preview ? "" : undefined);
  /** The picture the code makes: the embed page itself, at the size chosen. */
  panel.preview = () => {
    const frame = document.createElement("iframe");
    frame.src = embedAddress(now(), "");
    frame.title = "Jarajara";
    frame.width = String(WIDTH);
    frame.height = String(HEIGHTS[choices.size]);
    frame.dataset.testid = "embed-preview";
    return frame;
  };
  panel.credits = () =>
    now().lang === "ja"
      ? "Jarajara は MIT ライセンスのオープンソースです。"
      : "Jarajara is open source under the MIT licence.";
  new MutationObserver(refresh).observe(document.documentElement, { attributeFilter: ["lang", "data-cloth"] });
  refresh();

  return (tiles = choices.tiles) => {
    choices.tiles = tiles;
    refresh();
  };
}
