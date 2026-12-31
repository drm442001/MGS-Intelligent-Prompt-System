# MGS-TB-11 — Real-Browser Verification (Windows Chrome)

**Scope:** Manual verification of `Prompt Library Engine v2.5.6 - Test.html` in a real browser.
**Status:** Procedure documented and ready to execute. **Not executed in the build sandbox** (no browser available there). Automated jsdom QA (68 checks) is complete and green; this procedure closes the real-browser verification item.
**Prerequisite:** Google Chrome installed on Windows. No internet connection or account is required — the Engine is a fully local HTML file.

---

## 1. Prepare

1. Copy `Prompt Library Engine v2.5.6 - Test.html` to a local folder, e.g. `C:\MGS-TB11\`.
2. (Optional) Also copy the original `Prompt Library Engine v2.5.6.html` to the same folder for the regression spot-check in step 7.
3. Verify the file hash before testing:

   ```powershell
   Get-FileHash "C:\MGS-TB11\Prompt Library Engine v2.5.6 - Test.html" -Algorithm SHA256
   ```

   Expected: `9107e0b24c896d9330776c09e32f5d36586ec93e15100c26e6ddc1a8b0a434de`

## 2. Open the Engine

1. Open Google Chrome.
2. In the address bar, type:

   ```
   file:///C:/MGS-TB11/Prompt%20Library%20Engine%20v2.5.6%20-%20Test.html
   ```

   and press Enter.
3. Confirm the page renders: header "MGS Prompt Library Engine", the status line, and the Library tab with the dropzone. No console errors (press F12 → Console).

## 3. Load a library

1. Click **Load built-in sample** (or drag/drop a 14-section `.md` library onto the dropzone, or paste Markdown and click **Load pasted library**).
2. Select a prompt in the library list.
3. Confirm the 14 sections render and the status line shows the prompt count.

## 4. Branding OFF — baseline (default)

1. Switch to the **Image Studio** tab.
2. Scroll to **Thumbnail Controls**.
3. Confirm the **Thumbnail Branding** panel shows **Branding OFF** and the explanation text.
4. Confirm the thumbnail preview area shows **no** MGS brand badge.
5. Confirm the status line shows **no** "Thumbnail Branding" chip.
6. Click **Copy Thumbnail Prompt** and paste into a text editor: the copied text must contain **no** `BRANDING` block.
7. Switch to the **Library** tab, Section 10: confirm the note shows "Thumbnail branding: OFF — generated thumbnail prompts stay byte-identical to Engine v2.5.6".

## 5. Branding ON — feature verification

1. In Image Studio → Thumbnail Controls, click the **Branding OFF** toggle. It becomes **Branding ON**.
2. The panel now shows three fields — **Brand name**, **Tagline**, **Badge** — pre-filled with the approved defaults (`Motion Graphics Studio`, `MGS Prompt Library`, `MGS`), and a **Live brand block** preview.
3. Edit the fields (e.g., Brand name → `Acme Studio`, Badge → `AC`). Confirm:
   - the live brand block preview updates immediately;
   - the thumbnail preview area shows the brand badge (`AC`);
   - the Engine status line shows a **Thumbnail Branding v1.0 ON** chip;
   - typing does not lose focus in the field (caret stays in the field).
4. Click **Copy Thumbnail Prompt** and paste into a text editor. Verify the copied text ends with:

   ```
   BRANDING (MGS Thumbnail Branding System v1.0):
   BRAND: Acme Studio
   TAGLINE: MGS Prompt Library
   BADGE: "AC"
   BRAND STYLE (preset: Premium Dark): ...
   Place the badge and tagline exactly as specified. ...
   ```

5. Switch the **Style preset** selector (Library or Image Studio) through **Premium Dark**, **Cinematic Gold**, **Neon Purple**, **Minimal Clean**. Confirm the `BRAND STYLE (preset: ...)` line changes to match each preset.
6. Switch to the **Library** tab, Section 10: confirm the note shows "Thumbnail branding: ON (badge “AC”) — MGS Thumbnail Branding System v1.0".

## 6. Persistence

1. With branding ON and custom fields, press **F5** to reload the page.
2. Reload the library (Load built-in sample again).
3. Confirm branding is still **ON** and the fields still show the saved values (persisted via `localStorage` key `mgs.plx.v25.brand`).
4. Toggle branding OFF, reload, and confirm it stays OFF.

## 7. Regression spot-check (branding OFF)

1. In the Test Engine (branding OFF), copy **Copy Before Prompt**, **Copy Prompt + Negative**, and **Copy Full Body** for the selected prompt.
2. Open the original `Prompt Library Engine v2.5.6.html` in a second Chrome tab (same folder), load the same library, and copy the same three items.
3. Compare: the three copied texts must be identical between the Test Engine (branding OFF) and the original Engine v2.5.6.

## 8. Negative / edge checks

1. Clear the **Badge** field: the field must fall back to the default `MGS` (brand name falls back to `Motion Graphics Studio` when cleared).
2. Try pasting a long or pipe-containing value into a brand field (e.g., `A|B` plus 200 characters): the value is sanitized (pipes/newlines removed, length capped) and does not break the UI.
3. With branding ON, confirm **Copy Full Body** contains **no** `BRANDING` text (branding is thumbnail-prompt-only).
4. Confirm the Section 14 publisher contract area is unchanged and the hidden `data-contract` metadata is still produced.

## 9. Record results

For each step, record **PASS / FAIL**, the observed text or screenshot, and the Chrome version (About Google Chrome → version number). Attach screenshots of:

- the Thumbnail Branding panel with branding ON,
- the live brand block preview,
- the copied thumbnail prompt containing the BRANDING block,
- the status line with the Thumbnail Branding chip,
- the Section 10 branding status line.

If any step fails, note the exact step, the observed behavior, and the console errors (F12 → Console), and report it against this document before claiming real-browser verification.
