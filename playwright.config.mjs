// The demo's own tests: a real browser, real taps. `pnpm test:demo` builds the demo and runs them.
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const port = Number(process.env.JARAJARA_BROWSER_PORT ?? 8601);
if (!Number.isInteger(port) || port < 8600 || port > 8624) throw new Error("Use a Jarajara port (8600–8624).");

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.mjs",
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  use: { baseURL: `http://jarajara.test:${port}`, reducedMotion: "reduce", locale: "en-US" },
  expect: { toHaveScreenshot: { animations: "disabled", caret: "hide" } },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
