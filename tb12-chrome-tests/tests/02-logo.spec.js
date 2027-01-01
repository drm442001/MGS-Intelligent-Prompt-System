/**
 * MGS-TB-12 real-browser scenarios 4–6:
 *   4. Logo upload
 *   5. Logo persistence after refresh
 *   6. Logo replacement/removal
 */
"use strict";
const { test, expect } = require("@playwright/test");
const path = require("path");
const {
  openEngine, addFixtureLibrary, PLX, shot, PKG_ROOT
} = require("../lib/helpers");

const SAMPLE = path.join(PKG_ROOT, "fixtures", "sample-logo.png");
const ALT = path.join(PKG_ROOT, "fixtures", "alt-logo.png");

test.describe("TB-12 logo lifecycle", () => {
  test("4. Logo upload (UI file chooser + metadata)", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);

    // Open the picker through the UI action, then supply the fixture file.
    await page.click('[data-action="mgs-logo-pick"]');
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    await page.waitForTimeout(500);
    await shot(page, "04-logo-uploaded");

    const meta = await page.evaluate(() => window.__PLX_APP.PLX.mgsLogoMeta());
    const key = libId + "::" + uid;
    expect(meta[key]).toBeTruthy();
    expect(meta[key].w).toBe(320);
    expect(meta[key].h).toBe(120);
    expect(meta[key].mime).toBe("image/png");
  });

  test("5. Logo persistence after refresh", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    await page.waitForTimeout(500);

    // Reload the page — the engine must reload from localStorage metadata.
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.waitForFunction(
      () => window.__PLX_APP && window.__PLX_APP.PLX,
      null, { timeout: 30_000 }
    );
    await page.waitForTimeout(300);

    const after = await page.evaluate(() => {
      const meta = window.__PLX_APP.PLX.mgsLogoMeta();
      // Read the IndexedDB blob store directly to prove blob-level persistence.
      return new Promise((resolve) => {
        const req = indexedDB.open("mgs-plx-logos");
        req.onsuccess = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains("logos")) { resolve({ meta, blob: null }); return; }
          const get = db.transaction("logos", "readonly").objectStore("logos").getAll();
          get.onsuccess = () => {
            // Records are { key, blob } objects; index by key.
            const byKey = {};
            (get.result || []).forEach((rec) => { if (rec && rec.key) byKey[rec.key] = rec.blob; });
            resolve({ meta, blob: byKey });
          };
        };
        req.onerror = () => resolve({ meta, blob: null });
      });
    });

    const key = libId + "::" + uid;
    expect(after.meta[key]).toBeTruthy();
    expect(after.blob && after.blob[key]).toBeTruthy();
    await shot(page, "05-logo-persisted");
  });

  test("6. Logo replacement and removal", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    await page.waitForTimeout(400);
    await shot(page, "06-logo-original");

    // Replace with the alt logo.
    await page.click('[data-action="mgs-logo-replace"]');
    await page.setInputFiles("#mgsLogoInput", ALT);
    await page.waitForTimeout(400);
    const replaced = await page.evaluate(() => window.__PLX_APP.PLX.mgsLogoMeta());
    const key = libId + "::" + uid;
    expect(replaced[key].w).toBe(240);
    expect(replaced[key].h).toBe(90);
    await shot(page, "06-logo-replaced");

    // Remove.
    await page.click('[data-action="mgs-logo-remove"]');
    await page.waitForTimeout(300);
    const removed = await page.evaluate(() => window.__PLX_APP.PLX.mgsLogoMeta());
    expect(removed[key]).toBeUndefined();
    await shot(page, "06-logo-removed");
  });
});
