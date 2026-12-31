const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('/tmp/mgs-test/node_modules/jsdom');
const root = path.resolve(__dirname, '..');
const engine = fs.readFileSync(path.join(root, 'Prompt Library Engine v2.5.6.html'), 'utf8');
const templatePath = fs.existsSync(path.join(root, 'Template v5.2.md')) ? path.join(root, 'Template v5.2.md') : path.join(root, '..', 'Template v5.2.md');
const template = fs.readFileSync(templatePath, 'utf8');
const dom = new JSDOM(engine, { runScripts: 'dangerously', url: 'https://mgs.test/', pretendToBeVisual: true,
  beforeParse(w) { w.navigator.clipboard = { writeText: () => Promise.resolve() }; } });
const app = dom.window.__PLX_APP;
let pass = 0;
function test(name, fn) { fn(); pass++; console.log('PASS ' + name); }
function md(count, { bad = '' } = {}) {
  const names = Array.from({ length: count }, (_, i) => i === 0 ? 'SUBJECT' : i === 1 ? 'SUBJECT NAME' : 'VAR ' + (i + 1));
  const token = names.map(n => `[${n}]`).join(' ');
  const step4 = names.map(n => `-> [${n}] = ${n} A / ${n} B`).join('\n');
  const maps = names.map((n, i) => `-> [${n}] | ${i === 2 ? 'Conditional' : 'Reusable'} | applies: all${i === 2 ? ' | when: [SUBJECT] is set' : ''} | before: ${n} A | after: ${n} B | copy: ${n} A`).join('\n');
  return `# Regression\n\n## Prompt #1\n\n**1 · POST TITLE**\nRegression prompt title\n**2 · INTRODUCTION**\nA sufficiently detailed test introduction that allows the parser to exercise the full template shape.\n**3 · BEFORE IMAGE PROMPT**\nRaw portrait ${token}\n**4 · ALT TEXT - THUMBNAIL IMAGE**\nPortrait thumbnail alt description for the original subject\n**5 · ALT TEXT - BEFORE / AFTER IMAGES**\nBefore Image Alt: Raw portrait\nAfter Image Alt: Finished portrait\n**6 · PROMPT**\nEdit ${token} carefully.\n**7 · NEGATIVE PROMPT**\nAvoid artifacts and preserve the natural texture.\n**8 · COMPATIBLE AI TOOLS**\nChatGPT Images — Suitable; test\n**9 · HOW TO USE THIS PROMPT**\nStep 1: Upload.\nStep 2: Review.\nStep 3: Edit.\nStep 4: Customize these variables:\n${step4}\nStep 5: Compare.\nStep 6: Refine.\n**10 · THUMBNAIL IMAGE GENERATOR PROMPT**\nShow the before and after images.\n**11 · LABELS (SEO)**\nPhoto Editing\n**12 · PERMALINK**\nregression-prompt\n**13 · SEARCH DESCRIPTION**\nA detailed regression description for testing the prompt template and strict shared contract behavior.\n**14 · RECOMMENDED VARIABLE DEFAULTS**\n${maps}${bad}`;
}
const appAdded = app.addLibrary(md(6), 'official-six-contract-fixture');
const p6 = appAdded.prompts[0];
test('official six-variable contract parses and resolves all supported sections', () => {
  assert.equal(p6.custom.vars.length, 6);
  for (const section of ['before', 'prompt', 'negative', 'thumb']) {
    const result = app.resolveVariables(p6, 'copy', {}, [section]);
    assert.equal(result.ok, true, result.errors.join('; '));
  }
});
for (const n of [0, 1, 2, 3, 5, 8, 12]) test(`${n} variable fixture parses dynamically`, () => {
  const parsed = app.addLibrary(md(n), `count-${n}`);
  assert.equal(parsed.prompts[0].custom.vars.length, n);
  const r = app.resolveVariables(parsed.prompts[0], 'copy', {}, ['before', 'prompt', 'negative', 'thumb']);
  assert.equal(r.ok, true, r.errors.join('; '));
});
test('overlapping names replace without partial-token collision', () => {
  const p = app.addLibrary(md(2), 'overlap').prompts[0];
  const r = app.resolveVariables(p, 'after', { SUBJECT: 'person', 'SUBJECT NAME': 'named person' }, ['prompt']);
  assert.equal(r.ok, true, r.errors.join('; '));
  assert.match(r.values.prompt, /person named person/);
});
test('Manual Custom Value is accepted only with valid mapping and declared Step 4 variable', () => {
  const p = app.addLibrary(md(1), 'manual').prompts[0];
  assert.equal(app.resolveVariables(p, 'after', { SUBJECT: 'approved custom' }, ['prompt']).ok, true);
  p.raw.defaults = p.fields.defaults = '';
  const r = app.resolveVariables(p, 'after', { SUBJECT: 'approved custom' }, ['prompt']);
  assert.equal(r.ok, false);
});
for (const [name, mutate] of [
  ['missing mapping', s => s.split(/\r?\n/).filter(line => !line.startsWith('-> [SUBJECT] |')).join('\n')],
  ['missing default', s => s.split(/\r?\n/).filter(Boolean).join('\n').replace(/\| before: SUBJECT A/, '| before: ')],
  ['invalid option default', s => s.replace('before: SUBJECT A', 'before: not-an-option')],
  ['invalid conditional dependency', s => s.replace('when: [SUBJECT] is set', 'when: [UNKNOWN] is set')],
]) test(`${name} fails closed`, () => {
  const source = md(3);
  const p = app.addLibrary(source, name).prompts[0];
  p.raw.defaults = p.fields.defaults = mutate(p.raw.defaults);
  assert.equal(app.resolveVariables(p, 'copy', {}, ['prompt']).ok, false, name);
});
test('unresolved placeholder fails closed', () => {
  const p = app.addLibrary(md(1), 'unresolved').prompts[0];
  p.raw.prompt += ' [UNMAPPED]';
  assert.equal(app.resolveVariables(p, 'copy', {}, ['prompt']).ok, false);
});
test('legacy content with unresolved bracket tokens does not resolve as a permissive v5.2 contract', () => {
  const legacy = '# Legacy\n\n## Prompt #1\n\n**POST TITLE**\nLegacy title\n**PROMPT**\nUse [UNMAPPED] exactly\n**BEFORE IMAGE ALT**\nBefore image description\n**AFTER IMAGE ALT**\nAfter image description';
  const p = app.addLibrary(legacy, 'legacy fail closed').prompts[0];
  const r = app.resolveVariables(p, 'copy', {}, ['prompt']);
  assert.equal(r.ok, false);
});
test('Publisher metadata excludes private Section 14 text and public body excludes defaults', () => {
  const p = p6;
  const payload = app.payloads(p).original;
  assert.doesNotMatch(payload.copyFullBody, /RECOMMENDED VARIABLE DEFAULTS|\| Reusable \| applies:/);
  app.setTab('publisher'); app.render({ force: true });
  const contract = dom.window.document.querySelector('#pubbody textarea[readonly]');
  assert.ok(contract);
  assert.match(contract.value, /data-contract=/);
  assert.doesNotMatch(contract.value, /RECOMMENDED VARIABLE DEFAULTS/);
});
test('Quick Fill, Customize, Preview, Export and copy surfaces remain available', () => {
  app.setTab('library'); app.selectPrompt(p6.uid); app.render({ force: true });
  assert.equal(typeof app.setVar, 'function');
  assert.equal(typeof app.valuesFor, 'function');
  const before = app.payload(p6, 'copyBeforePrompt');
  const prompt = app.payload(p6, 'copyPrompt');
  const negative = app.payload(p6, 'copyNegative');
  const thumb = app.payload(p6, 'copyThumbPrompt');
  assert.ok(before && prompt && negative && thumb);
  assert.equal(typeof app.download, 'function');
  assert.equal(typeof app.payloads(p6).original.copyFullBody, 'string');
});
test('embedded Template equals authoritative standalone byte-for-byte', () => {
  const script = engine.match(/<script>([\s\S]*?)<\/script>/)[1];
  const m = script.match(/var TEMPLATE_TEXT = ("(?:\\.|[^"\\])*");/);
  assert.ok(m);
  assert.equal(JSON.parse(m[1]), template);
});
console.log(`PASS ${pass} focused UP-17A regression checks`);
dom.window.close();
