/**
 * MGS-TB-12 real-browser scenarios 1–3:
 *   1. Engine loading
 *   2. Branding ON/OFF
 *   3. Prompt branding identifier
 */
"use strict";
const { test, expect } = require("@playwright/test");
const { openEngine, addFixtureLibrary, PLX, shot } = require("../lib/helpers");

test.describe("TB-12 engine + branding", () => {
  test("1. Engine loading", async ({ page }) => {
    await openEngine(page);
    await shot(page, "01-engine-loaded");

    const state = await page.evaluate(() => {
      const app = window.__PLX_APP;
      const el = (id) => !!document.getElementById(id);
      return {
        hasApp: !!app,
        hasPLX: !!app.PLX,
        panels: {
          library: el("panel-library"),
          image: el("panel-image"),
          publisher: el("panel-publisher")
        },
        mgsPanels: {
          logo: el("mgs-logo-panel"),
          imageExtra: el("mgs-image-extra"),
          settings: el("mgs-settings-panel"),
          cropModal: el("mgs-crop-modal")
        },
        tag: app.PLX.MGS_TAG
      };
    });

    expect(state.hasApp).toBeTruthy();
    expect(state.hasPLX).toBeTruthy();
    expect(state.panels.library && state.panels.image && state.panels.publisher).toBeTruthy();
    expect(state.mgsPanels.logo && state.mgsPanels.imageExtra).toBeTruthy();
    expect(state.mgsPanels.settings).toBeTruthy();
    expect(state.mgsPanels.cropModal).toBeTruthy();
    expect(state.tag).toBe("MGS Thumbnail Branding System v1.0");
  });

  test("2. Branding ON/OFF", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);

    // ON
    await page.evaluate(() => {
      window.__PLX_APP.setBrand(true, { name: "MGS Test Brand", tagline: "Chrome test", badge: "TEST" });
    });
    await page.waitForTimeout(200);
    const on = await page.evaluate(() => window.__PLX_APP.brandState());
    expect(on.on).toBe(true);
    expect(on.profile.name).toBe("MGS Test Brand");
    await shot(page, "02-branding-on");

    // OFF
    await page.evaluate(() => window.__PLX_APP.setBrand(false, null));
    await page.waitForTimeout(200);
    const off = await page.evaluate(() => window.__PLX_APP.brandState());
    expect(off.on).toBe(false);
    await shot(page, "02-branding-off");
  });

  test("3. Prompt branding identifier", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);

    await page.evaluate(() => {
      window.__PLX_APP.setBrand(true, { name: "Chrome Brand Co", tagline: "Ident fixture", badge: "CB" });
      window.__PLX_APP.render({ force: true });
    });
    await page.waitForTimeout(200);

    const bodyText = await page.evaluate(() => {
      const app = window.__PLX_APP;
      const p = app.S.libs[0].prompts[0];
      const body = app.resolveVariables ? app.resolveVariables(p.fields) : p.fields;
      const pub = document.getElementById("panel-publisher");
      return {
        brandBlock: app.PLX.buildBrandBlock ? app.PLX.buildBrandBlock(app.S.brandProfile) : "",
        publisherText: pub ? pub.textContent : "",
        bodyText: typeof body === "string" ? body : JSON.stringify(body)
      };
    });

    const hasTag = bodyText.brandBlock.includes("MGS Thumbnail Branding System");
    const hasName = bodyText.brandBlock.includes("Chrome Brand Co");
    expect(hasTag).toBeTruthy();
    expect(hasName).toBeTruthy();
    await shot(page, "03-brand-identifier");
  });
});
