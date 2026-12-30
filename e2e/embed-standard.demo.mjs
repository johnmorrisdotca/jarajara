import { expect, test } from "@playwright/test";
import { serve, tap } from "./demo.mjs";
import { speak } from "./header.mjs";

test("the rack builder covers all attributes, writes host formats and restores its link", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (error) => errors.push(String(error)));
  await serve(page);
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  await expect(page.locator("#bld-stage jarajara-rack")).toHaveAttribute("tiles", "123m456p789s1112z");
  await expect(page.locator("#bld-groups [data-option]")).toHaveCount(21);
  await expect(page.getByTestId("opt-size").getByRole("button")).toHaveText(["small", "medium", "large"]);
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  const formats = [
    ["element", "Custom element", "<jarajara-rack"],
    ["iframe", "iframe", "<iframe"],
    ["module", "ES module", 'createElement("jarajara-rack")'],
    ["react", "React 19", "export function Example()"],
    ["vue", "Vue", "<script setup>"],
    ["svelte", "Svelte", "<script>"],
    ["angular", "Angular", "CUSTOM_ELEMENTS_SCHEMA"],
    ["html", "Plain HTML", "<jarajara-rack"],
    ["url", "iframe URL", "/embed/?tiles="],
  ];
  await expect(panel.getByRole("tab")).toHaveText(formats.map(([, name]) => name));
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.locator('button[slot="actions"]')).toHaveText(["Copy a link to this rack", "Start again"]);
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="note"]')).toContainText("differ from the defaults");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?tiles=123m456p789s1112z/);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/guides/embed-and-sounds.html");
  await expect(panel.locator('[part="credit-link"]')).toHaveAttribute("href", /\/CREDITS\.md$/);
  await expect(panel.locator('[part="credits"]')).toContainText("FluffyStuff");
  for (const [format, , example] of formats) {
    const tab = panel.locator(`[data-kind="${format}"]`);
    await tap(page, tab);
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(code).toContainText(example);
    await expect(code).toContainText("123m456p789s1112z");
    await expect(page).toHaveURL(new RegExp(`show=${format}$`));
  }
  await speak(page, "ja");
  await expect(page.locator("#bld-maker-says")).toContainText("手牌");
  await expect(panel.getByRole("tab").first()).toHaveText("カスタム要素");
  await expect(panel.locator('[part="copy"]')).toHaveText("コードをコピー");
  await expect(panel.locator('button[slot="actions"]')).toHaveText(["この手牌へのリンクをコピー", "最初からやり直す"]);
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/guides/embed-and-sounds.html");
  await expect(panel.locator('[part="credits"]')).toContainText("標準の牌");
  await page.reload();
  await expect(page.locator("#bld-stage jarajara-rack")).toBeVisible();
  await expect(panel.locator('[data-kind="url"]')).toHaveAttribute("aria-selected", "true");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("the embed link and iframe URL use the page language when a saved rack omits it", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=ja#make=rack&tiles=123m&show=url");
  const panel = page.getByTestId("bld-embed");
  const open = panel.locator('[part="open"]');
  const code = panel.locator('[part="code"]');
  await expect(code).toHaveText(/\/embed\/\?tiles=123m&lang=ja$/);
  await expect(open).toHaveAttribute("href", "embed/?tiles=123m&lang=ja");
  await tap(page, page.getByTestId("opt-lang").locator('[data-value="fr"]'));
  await expect(code).toHaveText(/\/embed\/\?tiles=123m&lang=fr$/);
  await expect(open).toHaveAttribute("href", "embed/?tiles=123m&lang=fr");
});

test("the builder copies the chosen hand and link, restores them and resets the hand", async ({ page }) => {
  await page.addInitScript(() => {
    window.copied = [];
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text) => window.copied.push(text) },
    });
  });
  await serve(page);
  await page.goto("/builder.html?lang=en#show=react");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  const copy = panel.locator('[part="copy"]');
  const tiles = page.locator("#opt-tiles");
  await expect(copy).toBeEnabled();
  // Keep the click in the input event's task so the delayed refresh cannot run first.
  await tiles.evaluate((field) => {
    field.value = "123m not-a-tile";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    document.getElementById("bld-embed").shadowRoot.querySelector('[part="copy"]').click();
  });
  await expect(page.getByTestId("bld-note")).toContainText("Use valid tiles");
  await expect(code).toBeEmpty();
  await expect(copy).toBeDisabled();
  expect(await page.evaluate(() => window.copied)).toEqual([]);
  await tiles.fill("123m");
  await tap(page, page.getByTestId("opt-size").locator('[data-value="large"]'));
  await expect(code).toContainText('tiles="123m"');
  await expect(code).toContainText('size="large"');
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", /^embed\/\?tiles=123m&size=large&lang=en$/);
  await tap(page, copy);
  await tap(page, page.getByTestId("bld-link"));
  await expect(page.getByTestId("bld-copied")).toHaveText("The link is copied.");
  const snippet = await code.textContent();
  expect(await page.evaluate(() => window.copied)).toEqual([snippet, page.url()]);
  await page.reload();
  await expect(panel.locator('[data-kind="react"]')).toHaveAttribute("aria-selected", "true");
  await expect(code).toHaveText(snippet);
  await expect(page.locator("#bld-stage jarajara-rack")).toHaveAttribute("tiles", "123m");
  await tap(page, page.getByTestId("bld-reset"));
  await expect(code).toContainText("123m456p789s1112z");
  await expect(code).not.toContainText("size=");
  await expect(panel.locator('[data-kind="react"]')).toHaveAttribute("aria-selected", "true");
});

test("rack properties preserve methods and structured values; false aliases disable picking", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?tiles=123m&pick=off&face-down=no&theme=dark");
  const rack = page.locator("jarajara-rack");
  await expect(rack).toBeVisible();
  expect(await rack.locator('[role="button"]').count()).toBe(0);
  const value = await rack.evaluate((element) => {
    element.width = 70;
    element.label = "Example rack";
    element.lifted = [0];
    element.group = "suit";
    element.mark = "•";
    return {
      tiles: element.tiles,
      lifted: element.lifted,
      group: typeof element.group,
      mark: typeof element.mark,
      width: element.getAttribute("width"),
      label: element.getAttribute("aria-label"),
      theme: element.style.colorScheme,
    };
  });
  expect(value).toMatchObject({
    tiles: ["a", "b", "c"],
    lifted: ["a"],
    group: "function",
    mark: "function",
    width: "70",
    label: "Example rack",
    theme: "dark",
  });
  await rack.evaluate(async (element) => {
    const { defineRack } = await import("../dist/element.js");
    defineRack("article-rack");
    defineRack("article-rack");
    element.faceDown = "false";
  });
  await expect(rack).toHaveAttribute("face-down", "false");
  expect(await page.evaluate(() => typeof customElements.get("article-rack"))).toBe("function");
});

test("the iframe validates complete tiles and renders labels as text without scrolling or storage", async ({
  page,
}) => {
  await serve(page);
  const label = '<img src=x onerror="bad">';
  await page.goto(
    `/embed/?tiles=123m&label=${encodeURIComponent(label)}&width=Infinity&design=invalid&back-colour=red%22%3E`,
  );
  await expect(page.locator("jarajara-rack")).toHaveAttribute("aria-label", label);
  await expect(page.locator("jarajara-rack")).not.toHaveAttribute("width", /.*/);
  await expect(page.locator("jarajara-rack")).not.toHaveAttribute("design", /.*/);
  expect(await page.locator("img").count()).toBe(0);
  expect(
    await page.evaluate(
      () =>
        document.documentElement.scrollWidth <= window.innerWidth &&
        document.documentElement.scrollHeight <= window.innerHeight &&
        window.localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("/embed/?tiles=123m%20not-a-tile");
  await expect(page.getByRole("status")).toContainText("Use valid tiles");
  await expect(page.locator("jarajara-rack")).toHaveCount(0);
});

test("keyboard picking forwards the same JSON-safe native detail across the iframe", async ({ baseURL, page }) => {
  await serve(page);
  const host = new URL(baseURL);
  host.hostname = "host.test";
  await page.route(host.href, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<script>window.messages=[];addEventListener("message",event=>{if(event.origin===${JSON.stringify(baseURL)})messages.push(event.data);});</script><iframe src="${baseURL}/embed/?tiles=123m&pick=one"></iframe>`,
    }),
  );
  await page.goto(host.href);
  const rack = page.frameLocator("iframe").locator("jarajara-rack");
  await rack.locator('[role="button"]').first().press("Enter");
  await expect
    .poll(() => page.evaluate(() => window.messages.some((message) => message.type === "jarajara-pick")))
    .toBe(true);
  const message = await page.evaluate(() => window.messages.find((made) => made.type === "jarajara-pick"));
  expect(message.detail).toEqual({ index: 0, code: "a", lifted: true });
  expect(JSON.parse(JSON.stringify(message))).toEqual(message);
  await expect(rack.locator('[role="button"]').first()).toHaveAttribute("aria-pressed", "true");
});
