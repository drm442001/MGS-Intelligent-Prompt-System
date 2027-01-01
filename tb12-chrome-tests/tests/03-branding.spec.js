/**
 * MGS-TB-12 real-browser scenarios 7–9:
 *   7. All four branding presets
 *   8. Actual logo pixels in Canvas output
 *   9. Logo opacity and position
 *
 * Scenario 8/9 pixel checks read REAL canvas pixels in Chrome (getImageData)
 * after drawing through the module's mgsCompositeDraw — no mocked canvas.
 */
"use strict";
const { test, expect } = require("@playwright/test");
const path = require("path");
const {
  openEngine, addFixtureLibrary, PLX, shot, PKG_ROOT, fixtureMeta, rgb
} = require("../lib/helpers");

const SAMPLE = path.join(PKG_ROOT, "fixtures", "sample-logo.png");

test.describe("TB-12 branding presets + canvas pixels", () => {
  test("7. All four branding presets", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);

    const presets = await page.evaluate(() => {
      const plx = window.__PLX_APP.PLX;
      const names = plx.BRAND_PRESET_STYLES ? Object.keys(plx.BRAND_PRESET_STYLES) : [];
      return names;
    });
    expect(presets.length).toBe(4);

    for (const name of presets) {
      await page.evaluate((presetName) => {
        const plx = window.__PLX_APP.PLX;
        const preset = plx.BRAND_PRESET_STYLES[presetName];
        window.__PLX_APP.setBrand(true, preset);
        window.__PLX_APP.render({ force: true });
      }, name);
      await page.waitForTimeout(200);
      const st = await page.evaluate(() => window.__PLX_APP.brandState());
      expect(st.on).toBe(true);
      await shot(page, "07-preset-" + name);
    }
  });

  test("8. Actual logo pixels in Canvas output", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    await page.waitForTimeout(400);

    // Draw the fixture logo onto a real canvas via mgsCompositeDraw, then
    // sample pixels where the logo field should be (magenta = sample logo).
    const probe = await page.evaluate(async () => {
      const plx = window.__PLX_APP.PLX;
      const img = await new Promise((resolve) => {
        const im = new Image();
        im.onload = () => resolve(im);
        im.onerror = () => resolve(null);
        im.src = "/tb12-chrome-tests/fixtures/sample-logo.png";
      });
      if (!img) return { error: "logo image did not load" };
      const canvas = document.createElement("canvas");
      canvas.width = 800; canvas.height = 400;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      const ok = plx.mgsCompositeDraw(ctx, {
        canvasW: canvas.width, canvasH: canvas.height,
        opacity: 1, logoW: img.naturalWidth, logoH: img.naturalHeight,
        position: "br", margin: 24, logo: img
      });
      // The magenta field occupies the left ~2/3 of the logo (disc is at 66%).
      const rect = plx.mgsLayoutRect(800, 400, img.naturalWidth, img.naturalHeight, "br", 24);
      const px = ctx.getImageData(Math.round(rect.left + 12), Math.round(rect.top + rect.h / 2), 1, 1).data;
      return { ok, rect, sample: [px[0], px[1], px[2]] };
    });

    expect(probe.ok).toBeTruthy();
    const expectRgb = fixtureMeta("sample-logo").dominant; // [233, 30, 99]
    for (let i = 0; i < 3; i++) {
      expect(Math.abs(probe.sample[i] - expectRgb[i])).toBeLessThanOrEqual(6);
    }
    await shot(page, "08-canvas-pixels");
  });

  test("9. Logo opacity and position", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    await page.waitForTimeout(400);

    const opacity = await page.evaluate(() => {
      const plx = window.__PLX_APP.PLX;
      return new Promise((resolve) => {
        const im = new Image();
        im.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = 600; canvas.height = 300;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          plx.mgsCompositeDraw(ctx, {
            canvasW: 600, canvasH: 300,
            opacity: 0.5, logoW: im.naturalWidth, logoH: im.naturalHeight,
            position: "br", margin: 20, logo: im
          });
          const rect = plx.mgsLayoutRect(600, 300, im.naturalWidth, im.naturalHeight, "br", 20);
          const px = ctx.getImageData(Math.round(rect.left + 12), Math.round(rect.top + rect.h / 2), 1, 1).data;
          resolve([px[0], px[1], px[2]]);
        };
        im.onerror = () => resolve(null);
        im.src = "/tb12-chrome-tests/fixtures/sample-logo.png";
      });
    });
    // magenta (233,30,99) blended at alpha 0.5 over white → (244,142,177) ± tolerance
    expect(opacity).not.toBeNull();
    const blended = [244, 142, 177];
    for (let i = 0; i < 3; i++) {
      expect(Math.abs(opacity[i] - blended[i])).toBeLessThanOrEqual(8);
    }

    const positions = await page.evaluate(() => {
      const plx = window.__PLX_APP.PLX;
      return new Promise((resolve) => {
        const im = new Image();
        im.onload = () => {
          const out = {};
          for (const pos of ["tl", "tr", "bl", "br"]) {
            const canvas = document.createElement("canvas");
            canvas.width = 600; canvas.height = 300;
            const ctx = canvas.getContext("2d");
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            plx.mgsCompositeDraw(ctx, {
              canvasW: 600, canvasH: 300,
              opacity: 1, logoW: im.naturalWidth, logoH: im.naturalHeight,
              position: pos, margin: 20, logo: im
            });
            // sample a point just inside the expected corner of the logo
            const rect = plx.mgsLayoutRect(600, 300, im.naturalWidth, im.naturalHeight, pos, 20);
            const px = ctx.getImageData(Math.round(rect.left + 12), Math.round(rect.top + rect.h / 2), 1, 1).data;
            out[pos] = [px[0], px[1], px[2]];
          }
          resolve(out);
        };
        im.onerror = () => resolve(null);
        im.src = "/tb12-chrome-tests/fixtures/sample-logo.png";
      });
    });
    expect(positions).not.toBeNull();
    for (const pos of ["tl", "tr", "bl", "br"]) {
      const [r, g, b] = positions[pos];
      expect(Math.abs(r - 233) + Math.abs(g - 30) + Math.abs(b - 99)).toBeLessThanOrEqual(18);
    }
    await shot(page, "09-opacity-position");
  });
});
