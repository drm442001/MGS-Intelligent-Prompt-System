/**
 * MGS-TB-12 Playwright configuration.
 *
 * Prefers the installed Google Chrome via `channel: 'chrome'`.
 * Override with MGS_CHROME_CHANNEL=chromium to use Playwright's bundled
 * Chromium instead (requires: npx playwright install chromium).
 *
 * The Engine is served over http://127.0.0.1 by lib/server.js so that
 * localStorage, IndexedDB and file downloads behave exactly like a real
 * deployment (file:// URLs restrict IndexedDB in some Chrome configurations).
 */
"use strict";
const { defineConfig } = require("@playwright/test");

const PORT = process.env.MGS_PORT || "8765";
const channel = process.env.MGS_CHROME_CHANNEL === "chromium" ? undefined : "chrome";

module.exports = defineConfig({
  testDir: "./tests",
  outputDir: "./test-output/artifacts",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 10_000 },
  webServer: {
    command: `node lib/server.js`,
    port: Number(PORT),
    reuseExistingServer: true,
    timeout: 30_000
  },
  reporter: [
    ["list"],
    ["json", { outputFile: "./test-output/results.json" }],
    ["html", { outputFolder: "./test-output/html-report", open: "never" }]
  ],
  use: {
    channel,
    headless: process.env.MGS_HEADED !== "1",
    screenshot: "only-on-failure",
    trace: "retain-on-failure",
    video: "retain-on-failure",
    viewport: { width: 1440, height: 900 },
    acceptDownloads: true
  }
});
