import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "@playwright/test";
import { pageLink, speak } from "./header.mjs";

const site = join(dirname(fileURLToPath(import.meta.url)), "..", "site");
async function serve(page) {
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(`${test.info().project.use.baseURL}/**`, (route) => {
    const { pathname } = new URL(route.request().url());
    const file = join(site, pathname.endsWith("/") ? `${pathname}index.html` : pathname);
    if (!existsSync(file)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({
      body: readFileSync(file),
      contentType: file.endsWith(".js") ? "text/javascript" : file.endsWith(".css") ? "text/css" : "text/html",
    });
  });
  return errors;
}
for (const path of ["/", "/builder.html"]) {
  test(`Docs follows the selected language on ${path}`, async ({ page }) => {
    const errors = await serve(page);
    await page.goto(`${path}?lang=ja&seed=42`);
    const docs = page.locator('header nav > [data-say="pageDocs"]');
    await expect(docs).toHaveText("ドキュメント");
    await expect(docs).toHaveAttribute("href", "docs/ja/index.html");
    await speak(page, "en");
    await expect(docs).toHaveAttribute("href", "docs/index.html");
    await speak(page, "ja");
    await (await pageLink(page, page.locator('[data-say="pageDocs"]'))).click();
    await expect(page).toHaveURL("/docs/ja/index.html");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");
    expect(errors).toEqual([]);
  });
}
test("API anchors lead through a reference and back to the native table", async ({ page }) => {
  const errors = await serve(page);
  await page.goto("/api.html");
  await expect(page.locator("h1")).toHaveText("Jarajara API: every export");
  expect(await page.locator("article[id]").count()).toBeGreaterThan(100);
  await page.locator("#main-faceOf h3 a").click();
  await expect(page.locator("h1")).toContainText("faceOf");
  await expect(page.locator("main")).toContainText("code");
  await page.locator("header .lang-opener").click();
  await page.locator('header .lang a[data-lang="ja"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ja");
  await (await pageLink(page, page.getByRole("link", { name: "デモ", exact: true }))).click();
  await expect(page.locator("#game .board svg")).toBeVisible();
  expect(errors).toEqual([]);
});

test("How to play explains the game in both languages, and the footer credits the drawings", async ({ page }) => {
  await serve(page);
  const facts = page.locator("#how .fam-facts dd");
  await page.goto("/?lang=en#how");
  await expect(facts).toHaveText(Array(5).fill(/[a-z]/));
  await expect(page.locator("#challenge-list li")).toHaveCount(7);
  await expect(page.locator("footer")).toContainText("FluffyStuff");
  await page.goto("/?lang=ja#how");
  await page.reload();
  await expect(facts).toHaveText(Array(5).fill(/[ぁ-ん]/));
  await page.locator('[data-family-tabs] [role="tab"][href="#play"]').click();
  await expect(page.locator("#game .board svg")).toBeVisible();
});
