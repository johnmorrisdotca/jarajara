import process from "node:process";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const views = [
  { name: "awase", path: "/?lang=en&help=off", ready: "#game .board svg" },
  { name: "tiles", path: "/?lang=en&help=off#tiles", ready: "#one-tile" },
  { name: "rack-builder", path: "/builder.html?lang=en", ready: 'html[data-ready="true"]' },
  { name: "documentation", path: "/docs/index.html", ready: "main h1" },
];

test.use({ colorScheme: "light", timezoneId: "UTC" });

for (const { name, path, ready } of views) {
  test.describe(name, () => {
    test.beforeEach(async ({ page }) => {
      await serve(page);
      if (name === "awase") {
        await page.clock.setFixedTime(new Date("2026-10-01T12:00:00Z"));
        await page.addInitScript(() => {
          localStorage.setItem("jarajara.page", JSON.stringify({ size: 15, level: "easy", seed: 2026, moves: "" }));
        });
      }
      await page.goto(path);
      await expect(page.locator(ready).first()).toBeVisible();
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(document.getAnimations().map(({ finished }) => finished));
      });
    });

    test("meets the automated WCAG 2.1 AA checks", async ({ page }, testInfo) => {
      test.slow(name === "awase", "Axe checks the full 144-tile board");
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      if (name === "tiles") {
        const tile = page.getByRole("button", { name: "east wind", exact: true }).and(page.locator("#one-tile"));
        await expect(tile).toHaveAccessibleName("east wind");
        await expect(tile.locator(".face svg")).toHaveAttribute("aria-hidden", "true");
      }
      const failures = [];
      for (const { id, nodes } of violations) {
        for (const { target } of nodes) {
          // The East glyph is part of the decorative tile face. Axe reads the SVG text as a visible button label.
          if (name === "tiles" && id === "label-content-name-mismatch" && target.join(" ") === "#one-tile") continue;
          failures.push(`${id}: ${target.join(" > ")}`);
        }
      }
      if (failures.length > 0) {
        await testInfo.attach("axe violations", {
          body: JSON.stringify(violations, null, 2),
          contentType: "application/json",
        });
      }
      expect(failures).toEqual([]);
    });

    if (name === "tiles") return;
    test("matches the desktop screenshot", async ({ page }, testInfo) => {
      test.skip(
        process.platform !== "linux" || process.arch !== "arm64" || testInfo.project.name !== "chromium-desk",
        "Linux arm64 Chromium baseline, the processor CI uses",
      );
      await expect(page).toHaveScreenshot(`${name}.png`);
    });
  });
}
