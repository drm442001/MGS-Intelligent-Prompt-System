/**
 * MGS-TB-12 real-browser scenarios 19–20:
 *   19. Standalone HTML export
 *   20. Exported HTML functionality
 */
"use strict";
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const {
  openEngine, addFixtureLibrary, shot, captureDownload
} = require("../lib/helpers");

test.describe("TB-12 standalone HTML export", () => {
  test("19. Standalone HTML export", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);
    // Export HTML button lives in the settings panel (panel-publisher).
    await page.evaluate(() => window.__PLX_APP.setTab("publisher"));
    await page.waitForTimeout(200);

    const dlPath = await captureDownload(
      page,
      () => page.click('[data-action="mgs-export-html"]'),
      "19-mgs-engine-export.html"
    );
    const html = fs.readFileSync(dlPath, "utf8");

    expect(html.startsWith("<!DOCTYPE html>")).toBeTruthy();
    expect(html.indexOf("</html>")).toBeGreaterThan(0);
    expect(html).toContain("MGS Thumbnail Branding System v1.0");
    expect(html).toContain("Composite Settings");
    await shot(page, "19-html-exported");
  });

  test("20. Exported HTML functionality", async ({ page, browser }) => {
    await openEngine(page);
    await addFixtureLibrary(page);
    // Export HTML button lives in the settings panel (panel-publisher).
    await page.evaluate(() => window.__PLX_APP.setTab("publisher"));
    await page.waitForTimeout(200);

    const dlPath = await captureDownload(
      page,
      () => page.click('[data-action="mgs-export-html"]'),
      "20-functionality-check.html"
    );

    // Open the exported standalone document in a fresh page and verify it
    // actually renders its branding report (not just contains strings).
    const page2 = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page2.goto("file:///" + dlPath.replace(/\\/g, "/"), { waitUntil: "domcontentloaded" });
    await page2.waitForTimeout(500);

    const rendered = await page2.evaluate(() => {
      const text = document.body.textContent || "";
      return {
        title: document.title,
        hasTag: text.includes("MGS Thumbnail Branding System v1.0"),
        hasComposite: text.includes("Composite Settings"),
        hasEngine: text.includes("Prompt Library Engine"),
        tables: document.querySelectorAll("table").length,
        headings: document.querySelectorAll("h1, h2").length
      };
    });

    expect(rendered.hasTag).toBeTruthy();
    expect(rendered.hasComposite).toBeTruthy();
    expect(rendered.hasEngine).toBeTruthy();
    expect(rendered.headings).toBeGreaterThan(0);
    await shot(page2, "20-exported-html-rendered");
    await page2.close();
  });
});
