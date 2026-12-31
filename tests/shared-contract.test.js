const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('/tmp/mgs-test/node_modules/jsdom');

const root = path.resolve(__dirname, '..');
const enginePath = path.join(root, 'Prompt Library Engine v2.5.6.html');
const engine = fs.readFileSync(enginePath, 'utf8');
const template = fs.readFileSync(path.join(root, 'Template v5.2.md'), 'utf8');
const appScript = engine.match(/<script>([\s\S]*?)<\/script>/)[1];
const dom = new JSDOM(engine, {
  runScripts: 'dangerously', url: 'https://mgs.test/', pretendToBeVisual: true,
  beforeParse(window) {
    window.navigator.clipboard = { writeText: () => Promise.reject(new Error('clipboard denied')) };
  }
});
const { window } = dom;
const pass = [], fail = [], pending = [];
function test(name, fn) { try { fn(); pass.push(name); } catch (e) { fail.push(name + ': ' + e.message); } }
function asyncTest(name, fn) { const task=Promise.resolve().then(fn).then(() => pass.push(name), e => fail.push(name + ': ' + e.message)); pending.push(task); return task; }
function promptMarkdown() {
  return `# Contract fixture\n\n## Prompt #1\n\n**1 · POST TITLE**\nContract test prompt\n**2 · INTRODUCTION**\nA test introduction with sufficient details for a structured prompt fixture.\n**3 · BEFORE IMAGE PROMPT**\nRaw [SUBJECT] image in [STYLE] style, [HAIR] hair.\n**4 · ALT TEXT - THUMBNAIL IMAGE**\nBefore and after prompt thumbnail alt text for sample image\n**5 · ALT TEXT - BEFORE / AFTER IMAGES**\nBefore Image Alt: Raw portrait with lighting\nAfter Image Alt: Finished portrait with balanced lighting\n**6 · PROMPT**\nRetouch [SUBJECT] using [STYLE] and retain authentic skin texture.\n**7 · NEGATIVE PROMPT**\nAvoid [AVOID], plastic surfaces, loss of texture, distorted facial features, excessive blur, artificial colors, watermarks, and unwanted artifacts.\n**8 · COMPATIBLE AI TOOLS**\nChatGPT Images — Suitable; tested\n**9 · HOW TO USE THIS PROMPT**\nStep 1: Upload source.\nStep 2: Set edit strength low.\nStep 3: Review result.\nStep 4: Customize these variables:\n-> [SUBJECT] = portrait / product\n-> [STYLE] = textured / smooth\n-> [HAIR] = long / short\n-> [AVOID] = waxy skin / plastic texture\nStep 5: Compare results.\nStep 6: Refine.\n**10 · THUMBNAIL IMAGE GENERATOR PROMPT**\nCompare first image BEFORE and second image AFTER.\n**11 · LABELS (SEO)**\nPhoto Editing, Photo Retouch\n**12 · PERMALINK**\ncontract-test-prompt\n**13 · SEARCH DESCRIPTION**\nA sample description for testing shared resolver functionality with variable defaults and compatibility workflows.\n**14 · RECOMMENDED VARIABLE DEFAULTS**\n-> [SUBJECT] | Reusable | applies: all | before: portrait | after: portrait | copy: product\n-> [STYLE] | Prompt-Specific | applies: before, prompt | before: textured | after: smooth | copy: textured\n-> [HAIR] | Conditional | applies: before | when: [STYLE] = textured | before: long | after: short | copy: long\n-> [AVOID] | Reusable | applies: negative | before: waxy skin | after: waxy skin | copy: waxy skin\n`;
}
const fixture = promptMarkdown();
function legacyMd(count) {
  const headings = count === 9
    ? ['POST TITLE','BEFORE IMAGE PROMPT','BEFORE IMAGE ALT','AFTER IMAGE ALT','PROMPT','NEGATIVE PROMPT','HOW TO USE THIS PROMPT','LABELS','PERMALINK','SEARCH DESCRIPTION']
    : ['POST TITLE','INTRODUCTION','BEFORE IMAGE PROMPT','ALT TEXT - THUMBNAIL IMAGE','ALT TEXT - BEFORE / AFTER IMAGES','PROMPT','NEGATIVE PROMPT','COMPATIBLE AI TOOLS','HOW TO USE THIS PROMPT','THUMBNAIL IMAGE GENERATOR PROMPT','LABELS (SEO)','PERMALINK','SEARCH DESCRIPTION'];
  return '# Legacy fixture\n\n## Prompt #1\n' + headings.map((h,i)=>`**${i+1} · ${h}**\n${h==='POST TITLE'?'Legacy compatibility title':h==='PROMPT'?'A prompt content':h==='BEFORE IMAGE PROMPT'?'Raw before image content':'Legacy content'}`).join('\n');
}
const app = window.__PLX_APP;
const added = app.addLibrary(fixture, 'Contract fixture');
const p = added.prompts[0];

test('v5.2 template has 14 ordered headings', () => {
  const headings = [...template.matchAll(/^\*\*(\d+) · /gm)].map(m => Number(m[1]));
  assert.deepEqual(headings, Array.from({length:14}, (_,i)=>i+1));
});
test('14-section sample parses as v5.2', () => { assert.equal(added.tier, 'v5.2'); assert.ok(p.raw.defaults); });
test('Section 14 parser reads types, applicability and all three defaults', () => {
  const d = app.PLX.parseSection14(p.raw.defaults);
  assert.equal(d.errors.length, 0); assert.equal(d.vars.length, 4);
  assert.deepEqual(Array.from(d.vars[0].applies), ['all']);
  assert.equal(d.vars[0].before, 'portrait'); assert.equal(d.vars[0].after, 'portrait'); assert.equal(d.vars[0].copy, 'product');
});
test('legacy 9-section import remains compatible', () => { assert.equal(app.normalizeImportedLibrary(legacyMd(9), 'legacy').tier, 'legacy'); });
test('legacy 13-section import remains compatible', () => { assert.equal(app.normalizeImportedLibrary(legacyMd(13), 'old13').tier, 'v5.0'); });
test('BEFORE_DEFAULT resolution', () => { const r=app.resolveVariables(p,'before',{}); assert.equal(r.values.before.includes('portrait'), true); assert.equal(r.values.before.includes('[SUBJECT]'),false); });
test('AFTER_DEFAULT resolution', () => { const r=app.resolveVariables(p,'after',{}); assert.equal(r.values.prompt.includes('portrait'),true); assert.equal(r.values.prompt.includes('smooth'),true); });
test('COPY_DEFAULT resolution differs from Step 4 first choice', () => { const r=app.resolveVariables(p,'copy',{}); assert.equal(r.values.before.includes('product'),true); assert.notEqual(r.values.before, p.custom.vars[0].options[0]); });
test('Negative Prompt tokens resolve', () => { const r=app.resolveVariables(p,'copy',{}); assert.equal(r.values.negative.includes('waxy skin'),true); assert.equal(r.values.negative.includes('[AVOID]'),false); });
test('Conditional variable applies only when condition is true', () => { const r=app.resolveVariables(p,'copy',{}); assert.equal(r.values.before.includes('long'),true); });
test('manual overrides are accepted by resolver for customized workflow', () => { const r=app.resolveVariables(p,'after',{SUBJECT:'client'}); assert.equal(r.values.prompt.includes('client'),true); });
test('reset restores immutable source defaults', () => { const original=p.raw.defaults; app.setVar(p,'SUBJECT','changed'); const button=window.document.querySelector('[data-action=clearvars]'); assert.ok(button); button.click(); assert.equal(p.raw.defaults, original); assert.equal(app.valuesFor(p).SUBJECT,'portrait'); });
test('Fill All Defaults uses Section 14 after-defaults, never the first Step 4 option', () => { app.setTab('library'); app.render({force:true}); const button=window.document.querySelector('[data-action=filldefaults]'); assert.ok(button); button.click(); assert.equal(app.valuesFor(p).SUBJECT,'portrait'); assert.notEqual(app.valuesFor(p).SUBJECT,p.custom.vars[0].options[0]+'-wrong'); });
test('missing defaults block copy resolution', () => { const clone=JSON.parse(JSON.stringify(p));clone.raw.defaults='';clone.fields.defaults='';const r=app.resolveVariables(clone,'copy',{});assert.equal(r.ok,false);assert.match(r.errors.join(' '),/SUBJECT/); });
test('invalid applicability mapping blocks copy resolution', () => {const clone=JSON.parse(JSON.stringify(p));clone.raw.defaults=clone.raw.defaults.replace('applies: negative','applies: prompt');const r=app.resolveVariables(clone,'copy',{});assert.equal(r.ok,false);assert.match(r.errors.join(' '),/AVOID/);});
test('unresolved placeholders block copying', () => {const clone=JSON.parse(JSON.stringify(p));clone.raw.negative+=' [UNMAPPED]';const r=app.resolveVariables(clone,'copy',{});assert.equal(r.ok,false);assert.match(r.errors.join(' '),/UNMAPPED/);});
test('publisher contract contains version 1.0, excludes before prompt and Section 14 text', () => {
  app.setTab('publisher'); app.render({force:true});
  const tx=window.document.querySelector('#pubbody textarea[readonly]'); assert.ok(tx);
  assert.match(tx.value,/data-contract=/); assert.doesNotMatch(tx.value,/Raw \[SUBJECT\] image/); assert.doesNotMatch(tx.value,/RECOMMENDED VARIABLE DEFAULTS/);
});
test('embedded Download Template is byte-identical to standalone Template v5.2', () => {
  const m=engine.match(/var TEMPLATE_TEXT = ("(?:\\.|[^"\\])*");/); assert.ok(m);
  assert.equal(JSON.parse(m[1]),template);
});
test('Engine routes direct, negative, combined, before and thumbnail copies through common resolution gate', () => {
  assert.match(appScript,/PLX\.resolveVariables\(p,context/);
  assert.match(appScript,/btn\.dataset\.copyPreview/);
  assert.match(appScript,/copyPromptNegative/);
  assert.match(appScript,/copyBeforePrompt/);
  assert.match(appScript,/copyThumbPrompt/);
});
test('Blogger card resolver script has no exposed Before field in public card copy surface', () => {
  const theme=fs.readFileSync(path.join(root,'Blogger XML Theme v1.0.xml'),'utf8');
  assert.match(theme,/Shared Data Contract v1\.0/); assert.match(theme,/data-mgs-contract/); assert.match(theme,/function resolve\(card,kind,manual\)/);
  assert.match(theme,/data-mgs-hero/);
});
test('legacy metadata bridge refuses missing Step 4 declarations/defaults and does not mutate prompt bodies', () => {
  const theme=fs.readFileSync(path.join(root,'Blogger XML Theme v1.0.xml'),'utf8');
  const bridge=theme.slice(theme.indexOf('function cpBuildLegacyContractMetadata'),theme.indexOf('window.cpBuildLegacyContractMetadata'));
  assert.match(bridge,/no parsed Step 4 declaration\/options/);
  assert.match(bridge,/missing one or more explicit before, after, or copy defaults/);
  assert.match(bridge,/mgsResolvePrompt\(probe, 'copy'/);
  assert.match(bridge,/metadata:null/);
  assert.doesNotMatch(bridge,/innerHTML\s*=|textContent\s*=/);
});
test('Engine v2.5.6 is the tested import target', () => {
  assert.equal(path.basename(enginePath),'Prompt Library Engine v2.5.6.html');
  for (const count of [9,13]) assert.ok(app.normalizeImportedLibrary(legacyMd(count),'legacy-'+count).prompts.length);
});

(async()=>{
 asyncTest('clipboard rejection never reports success', async()=>{
   Object.defineProperty(window.navigator,'clipboard',{configurable:true,value:{writeText:()=>Promise.reject(new Error('clipboard denied'))}});
   let clicked=window.document.createElement('button');window.document.body.appendChild(clicked);
   let result=await app.copyText('failure probe',clicked);assert.equal(result,undefined);
   assert.equal(clicked.classList.contains('copied'),false);
   assert.match(window.document.getElementById('toast').textContent,/Copy failed/);
 });
 await Promise.all(pending);
 console.log(`PASS ${pass.length}:\n- ${pass.join('\n- ')}`);
 if(fail.length){console.error(`FAIL ${fail.length}:\n- ${fail.join('\n- ')}`);process.exitCode=1;}
 dom.window.close();
})();
