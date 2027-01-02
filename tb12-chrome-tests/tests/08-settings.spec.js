/**
 * MGS-TB-12 real-browser scenarios 17–18:
 *   17. Settings import/export
 *   18. Factory Reset
 */
"use strict";
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");
const {
  openEngine, addFixtureLibrary, shot, captureDownload, PKG_ROOT
} = require("../lib/helpers");

const SAMPLE = path.join(PKG_ROOT, "fixtures", "sample-logo.png");

test.describe("TB-12 settings + factory reset", () => {
  test("17. Settings import/export", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);
    // Settings panel lives in panel-publisher (hidden unless its tab is active).
    await page.evaluate(() => window.__PLX_APP.setTab("publisher"));
    await page.waitForTimeout(200);

    // Mutate settings through the API, then export via the UI button.
    await page.evaluate(() => {
      const app = window.__PLX_APP;
      const s = app.PLX.mgsSanitizeSettings(app.PLX.mgsSettingsDefaults());
      s.composite.opacity = 0.7;
      s.composite.position = "tl";
      s.branding.name = "Import Export Probe";
      app.S.mgsSettings = s;
      app.PLX.mgsAction("mgs-comp-preview");
    });
    await page.waitForTimeout(300);

    const dlPath = await captureDownload(
      page,
      () => page.click('[data-action="mgs-settings-export"]'),
      "17-settings-export.json"
    );
    const exported = JSON.parse(fs.readFileSync(dlPath, "utf8"));
    expect(exported.composite.opacity).toBe(0.7);
    expect(exported.composite.position).toBe("tl");
    expect(exported.branding.name).toBe("Import Export Probe");

    // Reset settings, then import the exported file back through the hidden input.
    await page.evaluate(() => {
      const app = window.__PLX_APP;
      app.S.mgsSettings = app.PLX.mgsSanitizeSettings(app.PLX.mgsSettingsDefaults());
    });
    await page.setInputFiles("#mgs-settings-input", dlPath);
    await page.waitForTimeout(500);

    const restored = await page.evaluate(() => {
      const app = window.__PLX_APP;
      return {
        opacity: app.S.mgsSettings.composite.opacity,
        position: app.S.mgsSettings.composite.position,
        name: app.S.mgsSettings.branding.name
      };
    });
    expect(restored.opacity).toBe(0.7);
    expect(restored.position).toBe("tl");
    expect(restored.name).toBe("Import Export Probe");
    await shot(page, "17-settings-import-export");
  });

  test("18. Factory Reset", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    await page.setInputFiles("#mgsSlotInput", SAMPLE);
    await page.waitForTimeout(500);
    await shot(page, "18-before-reset");

    // Settings panel (Factory Reset button) lives in panel-publisher.
    await page.evaluate(() => window.__PLX_APP.setTab("publisher"));
    await page.waitForTimeout(200);

    const before = await page.evaluate(() => ({
      meta: Object.keys(window.__PLX_APP.PLX.mgsLogoMeta()).length,
      thumbs: Object.keys(window.__PLX_APP.S.libs[0].prompts[0].thumbs || {}).length
    }));
    expect(before.meta).toBeGreaterThan(0);
    expect(before.thumbs).toBeGreaterThan(0);

    // Factory Reset → confirm dialog → Yes.
    await page.click('[data-action="mgs-settings-confirm-reset"]');
    await page.waitForSelector('[data-action="mgs-settings-factory-reset"]', { timeout: 10_000 });
    await shot(page, "18-reset-confirm");
    await page.click('[data-action="mgs-settings-factory-reset"]');
    await page.waitForTimeout(800);
    await shot(page, "18-after-reset");

    const after = await page.evaluate(() => {
      const app = window.__PLX_APP;
      return new Promise((resolve) => {
        const meta = app.PLX.mgsLogoMeta();
        const req = indexedDB.open("mgs-plx-logos");
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("logos")) { resolve({ meta, blobCount: 0 }); return; }
          const getAll = db.transaction("logos", "readonly").objectStore("logos").getAllKeys();
          getAll.onsuccess = () => resolve({ meta, blobCount: getAll.result.length });
        };
        req.onerror = () => resolve({ meta, blobCount: -1 });
      });
    });

    const key = libId + "::" + uid;
    expect(after.meta[key]).toBeUndefined();
    expect(Object.keys(after.meta).length).toBe(0);
    expect(after.blobCount).toBe(0);
    const settings = await page.evaluate(() => {
      const s = window.__PLX_APP.S.mgsSettings;
      return { opacity: s.composite.opacity, on: s.branding.on };
    });
    // Authoritative factory default opacity is 0.95 (mgsDefaultSettings),
    // matching the UI slider default and documented behavior.
    expect(settings.opacity).toBe(0.95);
    expect(settings.on).toBe(false);
  });
});
