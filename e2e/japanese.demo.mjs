// The Japanese page: its buttons and choices are labelled in Japanese, and the board stays where it was.
import { expect, test } from "@playwright/test";

import { open, serve } from "./demo.mjs";

/** Words that are written in Latin letters in Japanese too, and hand notation such as 123m456p. */
const LATIN = /^(HTML|CSS|URL|iframe|npm|ESモジュール|English|iframe URL|React( 19)?|Vue|Svelte|Angular|TypeScript|JA|EN|[0-9mpsz ]+)$/;
const JAPANESE = /[ぁ-んァ-ヶー一-龠々]/;

/** The text of every button and choice on the page, those inside the elements' shadow roots too. */
const labels = (page) =>
  page.evaluate(() => {
    const found = [];
    const walk = (root) => {
      for (const element of root.querySelectorAll("*")) {
        if (element.shadowRoot) walk(element.shadowRoot);
        if (element.matches("button, option, [role=tab]") && element.closest("kazoku-language-picker") === null)
          found.push(element.textContent.replace(/\s+/g, " ").trim());
      }
    };
    walk(document);
    return found.filter(Boolean);
  });
const latinOnly = (texts) => texts.filter((text) => /[A-Za-z]/.test(text) && !JAPANESE.test(text) && !LATIN.test(text));

test("no button or choice on the Japanese page is labelled in Latin letters alone", async ({ page }) => {
  await open(page, "?lang=ja");
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await expect(page.locator("#back-picks")).toContainText("ひすい");
  expect(latinOnly(await labels(page))).toEqual([]);
});

test("no button or choice on the Japanese builder is labelled in Latin letters alone", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("html")).toHaveAttribute("data-ready", "true");
  expect(latinOnly(await labels(page))).toEqual([]);
});

for (const width of [390, 828, 1280]) {
  test(`the board keeps its box in either language at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const boxes = [];
    for (const lang of ["en", "ja"]) {
      await open(page, `?lang=${lang}`);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished)));
      const box = await page.locator('[data-testid="game"]').boundingBox();
      boxes.push({ y: Math.round(box.y), width: Math.round(box.width), height: Math.round(box.height) });
    }
    expect(boxes[1]).toEqual(boxes[0]);
  });
}
