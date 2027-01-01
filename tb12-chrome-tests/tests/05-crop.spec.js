/**
 * MGS-TB-12 real-browser scenarios 11–12:
 *   11. Smart Crop (preset + apply)
 *   12. Manual Crop (drag handles + apply)
 */
"use strict";
const { test, expect } = require("@playwright/test");
const path = require("path");
const {
  openEngine, addFixtureLibrary, shot, PKG_ROOT
} = require("../lib/helpers");

const SAMPLE = path.join(PKG_ROOT, "fixtures", "sample-logo.png");

test.describe("TB-12 crop", () => {
  test("11. Smart Crop", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);
    await page.setInputFiles("#mgsSlotInput", SAMPLE); // default slot = thumb
    await page.waitForTimeout(400);

    await page.click('[data-action="mgs-slot-crop"][data-slot="thumb"]');
    await page.waitForSelector("#mgs-crop-modal .mgs-crop-stage", { timeout: 10_000 });
    await shot(page, "11-crop-modal-open");

    // Choose a smart preset and apply.
    const presets = await page.$$eval("#mgs-crop-preset option", (o) => o.map((x) => x.value));
    expect(presets.length).toBeGreaterThan(0);
    await page.selectOption("#mgs-crop-preset", presets[0]);
    await page.click('[data-action="mgs-crop-smart"]');
    await page.waitForTimeout(200);
    await shot(page, "11-crop-smart-selected");

    await page.click('[data-action="mgs-crop-apply"]');
    await page.waitForTimeout(400);

    const cropped = await page.evaluate(() => {
      const p = window.__PLX_APP.S.libs[0].prompts[0];
      const e = p.thumbs && p.thumbs.thumb;
      return {
        hasRect: !!(e && e.cropRect),
        rect: e && e.cropRect,
        modalClosed: !document.getElementById("mgs-crop-modal") ||
          !document.querySelector("#mgs-crop-modal .mgs-crop-stage")
      };
    });
    expect(cropped.hasRect).toBeTruthy();
    expect(cropped.rect.w).toBeGreaterThanOrEqual(8);
    expect(cropped.rect.h).toBeGreaterThanOrEqual(8);
    expect(cropped.modalClosed).toBeTruthy();
    await shot(page, "11-crop-applied");
  });

  test("12. Manual Crop", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);
    await page.setInputFiles("#mgsSlotInput", SAMPLE);
    await page.waitForTimeout(400);

    await page.click('[data-action="mgs-slot-crop"][data-slot="thumb"]');
    await page.waitForSelector("#mgs-crop-modal .mgs-crop-box", { timeout: 10_000 });

    // Drag the crop box's bottom-right handle to shrink the selection.
    // Handles use class .mgs-crop-h with data-dir (nw/n/ne/e/se/s/sw/w).
    const handle = await page.$("#mgs-crop-modal .mgs-crop-box .mgs-crop-h[data-dir=\"se\"]");
    if (!handle) {
      // Fallback: drag the box itself if no explicit SE handle exists.
      const box = await page.$("#mgs-crop-modal .mgs-crop-box");
      const b = await box.boundingBox();
      await page.mouse.move(b.x + b.width - 4, b.y + b.height - 4);
      await page.mouse.down();
      await page.mouse.move(b.x + b.width - 60, b.y + b.height - 40, { steps: 8 });
      await page.mouse.up();
    } else {
      const hb = await handle.boundingBox();
      await page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2);
      await page.mouse.down();
      await page.mouse.move(hb.x + hb.width / 2 - 70, hb.y + hb.height / 2 - 50, { steps: 8 });
      await page.mouse.up();
    }
    await page.waitForTimeout(200);
    await shot(page, "12-crop-manual-dragged");

    await page.click('[data-action="mgs-crop-apply"]');
    await page.waitForTimeout(400);

    const cropped = await page.evaluate(() => {
      const p = window.__PLX_APP.S.libs[0].prompts[0];
      const e = p.thumbs && p.thumbs.thumb;
      return { hasRect: !!(e && e.cropRect), rect: e && e.cropRect };
    });
    expect(cropped.hasRect).toBeTruthy();
    expect(cropped.rect.w).toBeGreaterThanOrEqual(8);
    expect(cropped.rect.h).toBeGreaterThanOrEqual(8);
    await shot(page, "12-crop-manual-applied");
  });
});
