/**
 * MGS-TB-12 real-browser scenarios 15–16:
 *   15. Single ZIP export
 *   16. ZIP integrity (EOCD + central directory + CRC32 + payload bytes)
 *
 * Integrity is verified Node-side with lib/zipInspect.js (pure JS, no deps)
 * against the file Chrome actually downloaded.
 */
"use strict";
const { test, expect } = require("@playwright/test");
const fs = require("fs");
const path = require("path");
const {
  openEngine, addFixtureLibrary, shot, captureDownload, PKG_ROOT
} = require("../lib/helpers");
const { inspectZip } = require("../lib/zipInspect");

const SAMPLE = path.join(PKG_ROOT, "fixtures", "sample-logo.png");

test.describe("TB-12 ZIP export", () => {
  test("15. Single ZIP export", async ({ page }) => {
    await openEngine(page);
    const { libId, uid } = await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    for (const slot of ["before", "after", "thumb"]) {
      await page.setInputFiles("#mgsSlotInput", SAMPLE);
      await page.waitForTimeout(300);
    }

    // UI path: Export All packs all populated slots into ONE zip.
    const dlPath = await captureDownload(
      page,
      () => page.click('[data-action="mgs-export-all"]'),
      "15-mgs-export-all.zip"
    );
    expect(fs.existsSync(dlPath)).toBeTruthy();

    const head = fs.readFileSync(dlPath).slice(0, 4);
    // Pad each byte to 2 hex digits (03 -> "03", 04 -> "04") so the
    // signature compares as "504b0304" (PK\x03\x04).
    expect(Array.from(head).map((b) => b.toString(16).padStart(2, "0")).join("")).toBe("504b0304"); // PK\x03\x04

    // Also verify the PLX-level single-zip builder directly (deterministic names).
    const blob = await page.evaluate(async () => {
      const plx = window.__PLX_APP.PLX;
      const p = window.__PLX_APP.S.libs[0].prompts[0];
      const files = ["before", "after", "thumb"]
        .filter((s) => p.thumbs && p.thumbs[s])
        .map((s) => {
          const e = p.thumbs[s];
          return { name: "1-" + s + ".webp", data: null, type: "image/webp", url: e.url };
        });
      // mgsZip takes blobs; convert the data URLs first.
      const withBlobs = await Promise.all(files.map(async (f) => {
        const res = await fetch(f.url);
        return { name: f.name, data: await res.blob(), type: f.type };
      }));
      const zip = await plx.mgsZip(withBlobs);
      return zip ? { size: zip.size } : null;
    });
    expect(blob).toBeTruthy();
    expect(blob.size).toBeGreaterThan(100);
    await shot(page, "15-zip-exported");
  });

  test("16. ZIP integrity", async ({ page }) => {
    await openEngine(page);
    await addFixtureLibrary(page);
    await page.setInputFiles("#mgsLogoInput", SAMPLE);
    for (const slot of ["before", "after", "thumb"]) {
      await page.setInputFiles("#mgsSlotInput", SAMPLE);
      await page.waitForTimeout(300);
    }

    const dlPath = await captureDownload(
      page,
      () => page.click('[data-action="mgs-export-all"]'),
      "16-integrity-check.zip"
    );

    // Expected payloads: the export pipeline re-encodes to WebP, so we cannot
    // compare raw PNG bytes; instead we verify structure + CRC + decodability.
    const report = inspectZip(dlPath, {});
    expect(report.errors).toEqual([]);
    expect(report.ok).toBe(true);
    expect(report.eocdFound).toBe(true);
    expect(report.entryCount).toBeGreaterThanOrEqual(1);
    for (const e of report.entries) {
      expect(e.crcMatch).toBe(true);
      expect(e.dataLength).toBe(e.uncompSize);
      expect(e.name.endsWith(".webp")).toBe(true);
    }
    await shot(page, "16-zip-integrity");
  });
});
