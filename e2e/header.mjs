// The header's language button and Menu, pressed as a person presses them.
import { test } from "@playwright/test";

async function press(page, selector) {
  const target = page.locator(selector).first();
  await target.scrollIntoViewIfNeeded();
  if (test.info().project.use.hasTouch === true) await target.tap();
  else await target.click();
}

/** The language button stands beside the Menu: open it, choose, and close it. */
export async function speak(page, lang) {
  await press(page, "header kazoku-language-picker button.opener");
  await press(page, `kazoku-language-picker button[data-v="${lang}"]`);
  await page.keyboard.press("Escape");
}

/** Press something in the header's Menu (a cloth, Help), then close it. */
export async function inMenu(page, selector) {
  await press(page, "header kazoku-menu.fam-menu button.opener");
  await press(page, `header kazoku-menu.fam-menu ${selector}`);
  await page.keyboard.press("Escape");
}

/** The page links stand in the header on a desk and in the Menu on a phone: the one that can be pressed. */
export async function pageLink(page, find) {
  const link = page.locator("header nav > a").and(find);
  if (await link.isVisible()) return link;
  await page.locator("header kazoku-menu.fam-menu .opener").click();
  return page.locator("header kazoku-menu.fam-menu a").and(find);
}
