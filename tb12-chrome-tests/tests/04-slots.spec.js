/**
 * MGS-TB-12 real-browser scenario 10:
 *   10. All three thumbnail slots (before / after / thumb)
 */
"use strict";
const { test, expect } = require("@playwright/test");
const path = require("path");
const {
  openEngine, addFixtureLibrary, shot, PKG_ROOT
} = require("../lib/helpers");

const SAMPLE = path.join(PKG_ROOT, "fixtures", "sample-logo.png");

test.describe("TB-12 thumbnail slots", () => {
  test("10. All three thumbnail slots", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);

    // Assign each slot through the real UI: slot-add action + hidden input.
    for (const slot of ["before", "after", "thumb"]) {
      await page.click(`[data-action="mgs-slot-add"][data-slot="${slot}"]`);
      await page.setInputFiles("#mgsSlotInput", SAMPLE);
      await page.waitForTimeout(400);
    }
    await shot(page, "10-slots-assigned");

    const slots = await page.evaluate(() => {
      const app = window.__PLX_APP;
      const p = app.S.libs[0].prompts[0];
      const dom = {};
      for (const slot of ["before", "after", "thumb"]) {
        const nodes = document.querySelectorAll(`[data-slot="${slot}"] img, #mgs-image-extra [data-slot="${slot}"] img`);
        dom[slot] = nodes.length;
      }
      return {
        thumbs: Object.keys(p.thumbs || {}),
        entries: Object.fromEntries(
          Object.entries(p.thumbs || {}).map(([k, v]) => [k, {
            fileName: v.fileName, mime: v.mime, w: v.width, h: v.height
          }])
        ),
        dom
      };
    });

    expect(slots.thumbs.sort()).toEqual(["after", "before", "thumb"]);
    for (const slot of ["before", "after", "thumb"]) {
      const e = slots.entries[slot];
      expect(e).toBeTruthy();
      expect(e.mime).toBe("image/png");
      expect(e.w).toBe(320);
      expect(e.h).toBe(120);
      expect(slots.dom[slot] >= 1).toBeTruthy();
    }
  });
});
