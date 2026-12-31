/* MGS-TB-11 automated QA — MGS Thumbnail Branding System v1.0
 * Targets `Prompt Library Engine v2.5.6 - Test.html` and proves regression
 * parity with the original Engine v2.5.6 (branding OFF) plus the branding
 * feature set (branding ON).
 *
 * Requires jsdom at /tmp/mgs-test/node_modules/jsdom (see QA report).
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('/tmp/mgs-test/node_modules/jsdom');

const root = path.resolve(__dirname, '..');
const TEST_ENGINE = path.join(root, 'Prompt Library Engine v2.5.6 - Test.html');
const ORIG_ENGINE = path.join(root, 'Prompt Library Engine v2.5.6.html');
const template = fs.readFileSync(path.join(root, 'Template v5.2.md'), 'utf8');

async function loadEngine(file, seedLS) {
  const html = fs.readFileSync(file, 'utf8');
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', url: 'https://mgs.test/', pretendToBeVisual: true,
    beforeParse(window) {
      window.navigator.clipboard = { writeText: () => Promise.resolve() };
      if (seedLS) {
        try { Object.keys(seedLS).forEach(k => window.localStorage.setItem(k, seedLS[k])); } catch (e) {}
      }
    }
  });
  /* boot() runs on DOMContentLoaded; wait for it before assertions */
  await new Promise((resolve) => {
    if (dom.window.document.readyState === 'complete' || dom.window.document.readyState === 'interactive') resolve();
    else dom.window.addEventListener('DOMContentLoaded', resolve, { once: true });
  });
  await new Promise(r => setTimeout(r, 0));
  return dom;
}

const fixture = `# Contract fixture\n\n## Prompt #1\n\n**1 · POST TITLE**\nContract test prompt\n**2 · INTRODUCTION**\nA test introduction with sufficient details for a structured prompt fixture.\n**3 · BEFORE IMAGE PROMPT**\nRaw [SUBJECT] image in [STYLE] style, [HAIR] hair.\n**4 · ALT TEXT - THUMBNAIL IMAGE**\nBefore and after prompt thumbnail alt text for sample image\n**5 · ALT TEXT - BEFORE / AFTER IMAGES**\nBefore Image Alt: Raw portrait with lighting\nAfter Image Alt: Finished portrait with balanced lighting\n**6 · PROMPT**\nRetouch [SUBJECT] using [STYLE] and retain authentic skin texture.\n**7 · NEGATIVE PROMPT**\nAvoid [AVOID], plastic surfaces, loss of texture, distorted facial features, excessive blur, artificial colors, watermarks, and unwanted artifacts.\n**8 · COMPATIBLE AI TOOLS**\nChatGPT Images — Suitable; tested\n**9 · HOW TO USE THIS PROMPT**\nStep 1: Upload source.\nStep 2: Set edit strength low.\nStep 3: Review result.\nStep 4: Customize these variables:\n-> [SUBJECT] = portrait / product\n-> [STYLE] = textured / smooth\n-> [HAIR] = long / short\n-> [AVOID] = waxy skin / plastic texture\nStep 5: Compare results.\nStep 6: Refine.\n**10 · THUMBNAIL IMAGE GENERATOR PROMPT**\nLIBRARY S10 TEXT.\n**11 · LABELS (SEO)**\nPhoto Editing, Photo Retouch\n**12 · PERMALINK**\ncontract-test-prompt\n**13 · SEARCH DESCRIPTION**\nA sample description for testing shared resolver functionality with variable defaults and compatibility workflows.\n**14 · RECOMMENDED VARIABLE DEFAULTS**\n-> [SUBJECT] | Reusable | applies: all | before: portrait | after: portrait | copy: product\n-> [STYLE] | Prompt-Specific | applies: before, prompt | before: textured | after: smooth | copy: textured\n-> [HAIR] | Conditional | applies: before | when: [STYLE] = textured | before: long | after: short | copy: long\n-> [AVOID] | Reusable | applies: negative | before: waxy skin | after: waxy skin | copy: waxy skin\n`;

const fixtureNoS10 = fixture.replace('**10 · THUMBNAIL IMAGE GENERATOR PROMPT**\nLIBRARY S10 TEXT.\n', '');

let pass = 0, fail = [];
const pending = [];
function test(name, fn) {
  try {
    const r = fn();
    if (r && typeof r.then === 'function') {
      pending.push(r.then(
        () => { pass++; console.log('PASS ' + name); },
        (e) => { fail.push(name + ': ' + e.message); console.error('FAIL ' + name + ': ' + e.message); }
      ));
      return;
    }
    pass++; console.log('PASS ' + name);
  } catch (e) { fail.push(name + ': ' + e.message); console.error('FAIL ' + name + ': ' + e.message); }
}

/* ================= engines under test ================= */
(async () => {
const domTest = await loadEngine(TEST_ENGINE);
const app = domTest.window.__PLX_APP;
const domOrig = await loadEngine(ORIG_ENGINE);
const appOrig = domOrig.window.__PLX_APP;

const p = app.addLibrary(fixture, 'tb11-fixture').prompts[0];
const pOrig = appOrig.addLibrary(fixture, 'tb11-fixture').prompts[0];

/* ================= regression parity: Test engine keeps v2.5.6 core ================= */
test('Test engine reports PLX version 2.5.6 and brand version 1.0', () => {
  assert.equal(app.PLX.VERSION, '2.5.6');
  assert.equal(app.PLX.BRAND_VERSION, '1.0');
});
test('14-section fixture parses as v5.2 with Section 14 defaults', () => {
  assert.equal(p.tier, 'v5.2');
  assert.ok(p.raw.defaults);
  const d = app.PLX.parseSection14(p.raw.defaults);
  assert.equal(d.errors.length, 0);
  assert.equal(d.vars.length, 4);
});
test('BEFORE/AFTER/COPY default resolution unchanged', () => {
  const r = app.resolveVariables(p, 'copy', {});
  assert.equal(r.ok, true);
  assert.equal(r.values.before.includes('product'), true);
  assert.equal(r.values.prompt.includes('textured'), true);
  assert.equal(r.values.negative.includes('waxy skin'), true);
});
test('conditional variable applies only when condition is true', () => {
  const r = app.resolveVariables(p, 'copy', {});
  assert.equal(r.values.before.includes('long'), true);
});
test('missing defaults / invalid applicability / unresolved placeholders still fail closed', () => {
  const c1 = JSON.parse(JSON.stringify(p)); c1.raw.defaults = ''; c1.fields.defaults = '';
  assert.equal(app.resolveVariables(c1, 'copy', {}).ok, false);
  const c2 = JSON.parse(JSON.stringify(p)); c2.raw.defaults = c2.raw.defaults.replace('applies: negative', 'applies: prompt');
  assert.equal(app.resolveVariables(c2, 'copy', {}).ok, false);
  const c3 = JSON.parse(JSON.stringify(p)); c3.raw.negative += ' [UNMAPPED]';
  assert.equal(app.resolveVariables(c3, 'copy', {}).ok, false);
});
test('Publisher contract carries data-contract and excludes private Section 14 text', () => {
  app.setTab('publisher'); app.render({ force: true });
  const tx = domTest.window.document.querySelector('#pubbody textarea[readonly]');
  assert.ok(tx);
  assert.match(tx.value, /data-contract=/);
  assert.doesNotMatch(tx.value, /RECOMMENDED VARIABLE DEFAULTS/);
});
test('legacy 9- and 13-section imports remain compatible', () => {
  const mk = (n) => {
    const heads = n === 9
      ? ['POST TITLE','BEFORE IMAGE PROMPT','BEFORE IMAGE ALT','AFTER IMAGE ALT','PROMPT','NEGATIVE PROMPT','HOW TO USE THIS PROMPT','LABELS','PERMALINK','SEARCH DESCRIPTION']
      : ['POST TITLE','INTRODUCTION','BEFORE IMAGE PROMPT','ALT TEXT - THUMBNAIL IMAGE','ALT TEXT - BEFORE / AFTER IMAGES','PROMPT','NEGATIVE PROMPT','COMPATIBLE AI TOOLS','HOW TO USE THIS PROMPT','THUMBNAIL IMAGE GENERATOR PROMPT','LABELS (SEO)','PERMALINK','SEARCH DESCRIPTION'];
    return '# L\n\n## Prompt #1\n' + heads.map((h, i) => `**${i + 1} · ${h}**\ncontent ${i}`).join('\n');
  };
  assert.equal(app.normalizeImportedLibrary(mk(9), 'l9').tier, 'legacy');
  assert.equal(app.normalizeImportedLibrary(mk(13), 'l13').tier, 'v5.0');
});
test('embedded Download Template in Test engine is byte-identical to standalone Template v5.2', () => {
  const m = fs.readFileSync(TEST_ENGINE, 'utf8').match(/var TEMPLATE_TEXT = ("(?:\\.|[^"\\])*");/);
  assert.ok(m);
  assert.equal(JSON.parse(m[1]), template);
});

/* ================= byte-identical parity with original Engine v2.5.6 (branding OFF) ================= */
test('branding OFF: every payload of the Test engine is byte-identical to original Engine v2.5.6', () => {
  const names = ['copyTitle','copyBeforePrompt','copyPrompt','copyNegative','copyPromptNegative','copyFullBody','copyLabels','copyPermalink','copySearchDesc','copyThumbAlt','copyBeforeAlt','copyAfterAlt','copyThumbPrompt','copyThumbPromptProtected','copyHowto','copyAllSettings'];
  for (const n of names) {
    const a = app.payload(p, n), b = appOrig.payload(pOrig, n);
    assert.equal(a, b, 'payload mismatch: ' + n);
  }
  assert.equal(app.payload(p, 'copyThumbPrompt'), 'LIBRARY S10 TEXT.');
});
test('branding OFF: derive() output byte-identical to original engine', () => {
  const a = app.PLX.derive(p, { mode: 'original', preset: 'premium_dark' });
  const b = appOrig.PLX.derive(pOrig, { mode: 'original', preset: 'premium_dark' });
  assert.equal(a.thumb, b.thumb);
  assert.equal(a.thumbWithProtection, b.thumbWithProtection);
  assert.equal(a.brandApplied, false);
});

/* ================= MGS Thumbnail Branding System v1.0 ================= */
test('default brand state is OFF with approved defaults', () => {
  const st = app.brandState();
  assert.equal(st.on, false);
  assert.equal(st.version, '1.0');
  assert.equal(JSON.stringify(app.PLX.BRAND_DEFAULTS), JSON.stringify({ name: 'Motion Graphics Studio', tagline: 'MGS Prompt Library', badge: 'MGS' }));
});
test('buildBrandBlock is deterministic and structurally correct', () => {
  const profile = { name: 'Motion Graphics Studio', tagline: 'MGS Prompt Library', badge: 'MGS' };
  const b1 = app.PLX.buildBrandBlock(profile, 'premium_dark');
  const b2 = app.PLX.buildBrandBlock(profile, 'premium_dark');
  assert.equal(b1, b2);
  assert.match(b1, /^BRANDING \(MGS Thumbnail Branding System v1\.0\):/);
  assert.match(b1, /BRAND: Motion Graphics Studio/);
  assert.match(b1, /TAGLINE: MGS Prompt Library/);
  assert.match(b1, /BADGE: "MGS"/);
  assert.match(b1, /BRAND STYLE \(preset: Premium Dark\):/);
  assert.match(b1, /Do not alter the title, the before\/after images/);
});
test('buildBrandBlock returns empty for disabled/empty profile', () => {
  assert.equal(app.PLX.buildBrandBlock(null, 'premium_dark'), '');
  assert.equal(app.PLX.buildBrandBlock({ name: '', tagline: '', badge: '' }, 'premium_dark'), '');
});
test('appendBrand is append-only and idempotent', () => {
  const profile = app.PLX.BRAND_DEFAULTS;
  const base = 'Create a thumbnail.';
  const once = app.PLX.appendBrand(base, profile, 'neon_purple');
  assert.equal(once, base + '\n\n' + app.PLX.buildBrandBlock(profile, 'neon_purple'));
  assert.equal(app.PLX.appendBrand(once, profile, 'neon_purple'), once);
  assert.equal(app.PLX.appendBrand('', profile, 'neon_purple'), app.PLX.buildBrandBlock(profile, 'neon_purple'));
  assert.equal(app.PLX.appendBrand(base, null, 'neon_purple'), base);
});
test('brand ON: copyThumbPrompt appends the brand block to the library S10 prompt', () => {
  app.setBrand(true);
  const t = app.payload(p, 'copyThumbPrompt');
  assert.equal(t.indexOf('LIBRARY S10 TEXT.'), 0);
  assert.match(t, /BRANDING \(MGS Thumbnail Branding System v1\.0\):/);
  assert.match(t, /BRAND: Motion Graphics Studio/);
});
test('brand ON: protected thumbnail copy keeps brand block before SOURCE IMAGE PROTECTION', () => {
  const prot = app.payload(p, 'copyThumbPromptProtected');
  const bi = prot.indexOf('BRANDING (MGS Thumbnail Branding System');
  const pi = prot.indexOf('SOURCE IMAGE PROTECTION');
  assert.ok(bi > -1 && pi > -1 && bi < pi, 'brand must precede protection');
  assert.match(prot, /Only create thumbnail composition around supplied images\.$/);
});
test('brand ON: all four style presets produce preset-matched brand style notes', () => {
  const presets = ['premium_dark', 'cinematic_gold', 'neon_purple', 'minimal_clean'];
  for (const pre of presets) {
    app.setPreset(pre);
    const block = app.PLX.buildBrandBlock(app.PLX.BRAND_DEFAULTS, pre);
    assert.match(block, new RegExp('BRAND STYLE \\(preset: ' + app.PLX.PRESET_NAMES[pre].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\):'));
    const thumb = app.PLX.derive(p, { mode: 'original', preset: pre, brand: app.PLX.BRAND_DEFAULTS });
    assert.match(thumb.thumb, /BRANDING \(MGS Thumbnail Branding System v1\.0\):/);
    assert.equal(thumb.brandApplied, true);
  }
  app.setPreset('premium_dark');
});
test('brand ON with no library Section 10 falls back to the preset-generated prompt plus brand', () => {
  app.setBrand(false);
  const pn = app.addLibrary(fixtureNoS10, 'tb11-noS10').prompts[0];
  const off = app.payload(pn, 'copyThumbPrompt');
  assert.equal(off, ''); /* preserved v2.5.6 behavior when branding is OFF */
  app.setBrand(true);
  const on = app.payload(pn, 'copyThumbPrompt');
  assert.match(on, /^Create a professional YouTube\/blog thumbnail image, EXACT size 1200x630 pixels/);
  assert.match(on, /BRANDING \(MGS Thumbnail Branding System v1\.0\):/);
  app.setBrand(false);
});
test('brand ON never alters Before/After/Full Body/alt payloads', () => {
  app.setBrand(true);
  const base = { before: appOrig.payload(pOrig, 'copyBeforePrompt'), prompt: appOrig.payload(pOrig, 'copyPrompt'), negative: appOrig.payload(pOrig, 'copyNegative'), body: appOrig.payload(pOrig, 'copyFullBody'), alt: appOrig.payload(pOrig, 'copyThumbAlt') };
  assert.equal(app.payload(p, 'copyBeforePrompt'), base.before);
  assert.equal(app.payload(p, 'copyPrompt'), base.prompt);
  assert.equal(app.payload(p, 'copyNegative'), base.negative);
  assert.equal(app.payload(p, 'copyFullBody'), base.body);
  assert.equal(app.payload(p, 'copyThumbAlt'), base.alt);
  assert.doesNotMatch(app.payload(p, 'copyFullBody'), /BRANDING/);
  app.setBrand(false);
});
test('custom brand profile fields are reflected in the brand block', () => {
  app.setBrand(true, { name: 'Acme Studio', tagline: 'Pro Output', badge: 'AC' });
  const t = app.payload(p, 'copyThumbPrompt');
  assert.match(t, /BRAND: Acme Studio/);
  assert.match(t, /TAGLINE: Pro Output/);
  assert.match(t, /BADGE: "AC"/);
  app.setBrand(false);
});
test('sanitizeBrandField strips pipes/newlines and enforces limits', () => {
  assert.equal(app.PLX.sanitizeBrandField('a|b\nc', 80), 'a b c');
  assert.equal(app.PLX.sanitizeBrandField('x'.repeat(100), 60).length, 60);
  assert.equal(app.PLX.sanitizeBrandField('   ', 80), '');
});
test('brand toggle invalidates the payload cache (signature includes brand state)', () => {
  app.setBrand(false);
  const offPayload = app.payload(p, 'copyThumbPrompt');
  app.setBrand(true);
  const onPayload = app.payload(p, 'copyThumbPrompt');
  assert.notEqual(offPayload, onPayload);
  app.setBrand(false);
  assert.equal(app.payload(p, 'copyThumbPrompt'), offPayload);
});
test('brand profile persists to localStorage and is restored on load', async () => {
  const lsKey = 'mgs.plx.v25.brand';
  app.setBrand(true, { name: 'Persisted Studio', tagline: 'Tag', badge: 'PS' });
  const stored = domTest.window.localStorage.getItem(lsKey);
  assert.ok(stored);
  const parsed = JSON.parse(stored);
  assert.equal(parsed.on, true);
  assert.equal(parsed.name, 'Persisted Studio');
  const dom2 = await loadEngine(TEST_ENGINE, { [lsKey]: stored });
  const app2 = dom2.window.__PLX_APP;
  const st = app2.brandState();
  assert.equal(st.on, true);
  assert.equal(st.profile.name, 'Persisted Studio');
  assert.equal(st.profile.badge, 'PS');
  dom2.window.close();
  app.setBrand(false);
});

/* ================= UI integration ================= */
test('image tab renders the Thumbnail Branding panel and toggle', () => {
  app.setBrand(true);
  app.setTab('image'); app.render({ force: true });
  const body = domTest.window.document.getElementById('imagebody').innerHTML;
  assert.match(body, /Thumbnail Branding/);
  assert.match(body, /MGS Thumbnail Branding System v1\.0/);
  assert.match(body, /data-action="brandtoggle"/);
  assert.match(body, /data-action="brandfield"/);
  assert.match(body, /Live brand block/);
  assert.match(body, /mgs-lib-brand-badge/);
  app.setBrand(false);
});
test('library tab Section 10 shows branding status chip', () => {
  app.setTab('library'); app.render({ force: true });
  let body = domTest.window.document.getElementById('libbody').innerHTML;
  assert.match(body, /Thumbnail branding: <b>OFF<\/b>/);
  app.setBrand(true);
  app.render({ force: true });
  body = domTest.window.document.getElementById('libbody').innerHTML;
  assert.match(body, /Thumbnail branding: <b>ON<\/b>/);
  app.setBrand(false);
});
test('preset and thumbnail-title controls remain present with branding UI', () => {
  app.setBrand(true);
  app.setTab('image'); app.render({ force: true });
  const body = domTest.window.document.getElementById('imagebody').innerHTML;
  assert.match(body, /data-action="preset"/);
  assert.match(body, /Copy Thumbnail Title/);
  assert.match(body, /Copy Thumbnail Prompt/);
  app.setBrand(false);
});

await Promise.all(pending);
console.log(`\nPASS ${pass} TB-11 checks`);
if (fail.length) {
  console.error(`FAIL ${fail.length}:\n- ${fail.join('\n- ')}`);
  process.exitCode = 1;
}
domTest.window.close();
domOrig.window.close();
})();
