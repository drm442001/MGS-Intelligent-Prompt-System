# MGS Master Workflow Guide

**Guide version:** 1.1 — consolidated workflow and compatibility status  
**Authority:** Operational guide for the repository artifacts named below. The files and executed tests are the source of truth for implementation facts; this guide does not certify live Blogger behavior.  
**Audience:** Blogger owners, prompt authors, maintainers, and AI agents.

## Contents

1. [System map and verified status](#1-system-map-and-verified-status)
2. [Author a category library](#2-author-a-category-library)
3. [Section 14 and variable rules](#3-section-14-and-variable-rules)
4. [Import and validate in the Engine](#4-import-and-validate-in-the-engine)
5. [Create and attach image assets](#5-create-and-attach-image-assets)
6. [Prepare Publisher fields](#6-prepare-publisher-fields)
7. [Locked Blogger post workflow](#7-locked-blogger-post-workflow)
8. [Theme, Universal Card, and legacy behavior](#8-theme-universal-card-and-legacy-behavior)
9. [Testing, backup, and release](#9-testing-backup-and-release)
10. [Per-prompt checklist](#10-per-prompt-checklist)
11. [AI/Agent operating instructions](#11-aiagent-operating-instructions)

## 1. System map and verified status

| Component | Role | Evidence boundary |
|---|---|---|
| [Standalone Template v5.2](../Template%20v5.2.md) | Authoring rules and Markdown starter: 14 sections, Step 4 variables, Section 14 metadata, assets, and SEO. Variable count is prompt-specific and dynamic. | The standalone template was imported and resolved with the local Engine v2.5.6. Do not confuse it with the Engine's embedded download copy. |
| [Prompt Library Engine v2.5.6](../Prompt%20Library%20Engine%20v2.5.6.html) | Local HTML workbench for Markdown import, validation, variable preview/copy, Image Studio role checks, and Blogger Publisher fields. | Its code can prepare/copy content; it does not log into Blogger, generate image pixels, upload images, or publish posts. |
| [Blogger XML Theme v1.0](../Blogger%20XML%20Theme%20v1.0.xml) | Theme source containing post/card display, Shared Data Contract resolution, and customization/copy code. | Local source and resolver tests are not proof of deployment or live Blogger runtime compatibility. No Blogger Compose View round-trip is verified. |
| Universal Card | Theme's public card experience and related actions. | A version label or local source inspection is not proof that every card feature works on a live blog. Live-card verification must be performed before making that claim. |
| Live Blogger post | Blogger-owned saved/published content. | No instructions in this guide authorize changing existing posts. A public rendered page does not prove saved metadata or editor round-trip behavior. |

### Version pairing and embedded-template warning

For a new 14-section library, use the **standalone `Template v5.2.md`** with Engine v2.5.6 and the Theme v1.0 source. The Engine's embedded **Download Template** is an older copy and may be stale; this template-only correction did not update it. Use the standalone file until a separately authorized Engine update synchronizes the embedded template. Engine support for importing legacy 9- and 13-section libraries does not automatically give those libraries complete v5.2/Section 14 behavior.

### Confirmed implementation facts vs. unverified behavior

- The local Engine source contains Section 14 parsing/resolution, a Publisher serializer that emits a hidden `<div class="mgs-prompt-contract" hidden data-contract="…"></div>`, and Full Body rich clipboard logic. The serialized format is the existing hidden DIV / JSON data attribute; it has not been migrated to comments or another format.
- Local Engine tests exercised the template parser/resolver and mocked clipboard payload/failure paths. The UP-16 count fixtures exercised 1, 2, 3, 5, 8, and 12 variables, mixed counts per prompt, conditional values, overlapping token names, Manual Values, and fail-closed errors.
- The existing shared-contract suite had one known failure: its assertion that the Engine's embedded template is byte-identical to the standalone template. That failure reflects the stale embedded copy; the Engine was not changed in the template-only correction.
- **Blogger Compose View → paste → HTML/source → save draft → reopen: NOT VERIFIED.** The clipboard tests were mocked and are not a Blogger editor test.
- **Live Theme / Universal Card behavior: NOT VERIFIED by a controlled Blogger deployment or browser session.** Local resolver parity checks do not substitute for that verification.

## 2. Author a category library

1. Start from the standalone Template v5.2 and save a category-specific working copy, such as `Wedding-Edit-Prompts.md` or `Photo-Retouch-Prompts.md`.
2. Use one category per library. The template's production batch target is Prompt #1 through Prompt #50; each record begins with `## Prompt #N` and contains the locked 14 sections in order.
3. Write each section for its intended role:
   - **1 Post Title:** unique, search-friendly title.
   - **2 Introduction:** short public opening; no variable placeholders.
   - **3 Before Image Prompt:** raw/problem state, not part of the public Full Body.
   - **4 Thumbnail Alt Text** and **5 Before/After Alt Text:** descriptive accessibility text.
   - **6 Prompt:** edit instructions that protect identity and texture.
   - **7 Negative Prompt:** artifacts and unwanted changes to avoid.
   - **8 Compatible AI Tools:** only assessed tools and accurate compatibility claims.
   - **9 How To Use This Prompt:** instructions and the Step 4 variable declarations.
   - **10 Thumbnail Image Generator Prompt:** optional 1200×630 composition; specify first reference = BEFORE and second = AFTER.
   - **11 Labels:** approved category first, up to five labels total.
   - **12 Permalink:** unique lowercase hyphenated slug, no year, maximum 70 characters.
   - **13 Search Description:** 120–150 characters; no variables.
   - **14 Recommended Variable Defaults:** one Shared Data Contract mapping per Step 4 variable.
4. Preserve filenames and roles: use exact `Before` and `After` suffixes (for example, `1 Portrait Before.jpg`, `1 Portrait After.jpg`). Supported image formats in the Engine include JPG/JPEG, PNG, and WebP. Thumbnail endings include `_cover.jpg`, `cover.jpg`, `-cover.jpg`, `thumb.jpg`, `_thumb.jpg`, and `-thumb.jpg`.
5. Preserve the approved category and label lists in the standalone template. Use the exact category/submenu vocabulary expected by the Engine/Theme; primary category first, no more than five total labels, no trailing comma.

## 3. Section 14 and variable rules

### Dynamic count and synchronization

Variable count is determined by each prompt's actual customization requirements. There is **no mandatory minimum and no fixed maximum**. Do not add variables merely to reach a count. A variable needs a meaningful purpose, one Step 4 declaration, an exact case-sensitive token in the section(s) where it should act, and exactly one Section 14 mapping. Different prompts in the same library may have different counts.

The intended data path is:

`Section 9 Step 4 → Section 14 → Engine resolver → Publisher metadata → Blogger Theme resolver`

Use a variable in Section 3, Section 6, or Section 10 only when it meaningfully customizes that section. A variable need not appear in both Sections 3 and 6. Every applicable token must be mapped and its `applies` value must include the relevant context.

### Existing Shared Data Contract v1.0 grammar

Use one mapping per variable, with the supported grammar:

```text
-> [VARIABLE NAME] | TYPE | applies: SCOPE | before: VALUE | after: VALUE | copy: VALUE
```

Supported types are `Prompt-Specific`, `Reusable`, and `Conditional`. Supported applicability values are `before`, `prompt`, `negative`, `thumb`, `all`, and `none`. A Conditional mapping includes a supported `when:` condition, such as `[OTHER VARIABLE] = VALUE`, `[OTHER VARIABLE] != VALUE`, `[OTHER VARIABLE] is set`, or `[OTHER VARIABLE] is not set`.

Every mapping requires BEFORE, AFTER, and COPY defaults. Names must match Step 4 exactly; duplicate names, missing mappings, malformed conditions, invalid applicability, invalid defaults, and unresolved placeholders must block contract-dependent resolution/copy. Defaults must match the declared Step 4 options. A user-entered Manual Custom Value is permitted only through the existing UI rules and only after the contract and applicability checks pass; it cannot supply a missing mapping, cure a duplicate/invalid contract, or create an implicit default. Never invent values, choose `options[0]`, or bypass validation with “Copy Anyway.”

The Engine's current validation expects each declared variable to occur in at least one recognized target: Section 3, Section 6, or Section 10. The current Engine flags a variable used **only** in another section (for example, Section 7) as having no target. Additional uses in other contexts are only safe when the variable also occurs in a recognized target and `applies` allows the requested context. Do not imply support for Section-7-only or Section-9-only variables without a separately verified Engine change.

### Private metadata

Section 14 is not public prompt text. The existing Publisher serializer produces a hidden DIV carrying JSON in `data-contract`; Full Body is intended to carry this element together with the public body as one rich clipboard operation. Do not change the serialization format, copy metadata separately, insert it manually, or expose it visibly. The exact Blogger Compose View preservation behavior remains **NOT VERIFIED**.

## 4. Import and validate in the Engine

1. Open `Prompt Library Engine v2.5.6.html` in a modern browser.
2. Import the `.md` library by file selection, drag-and-drop, or the paste/load option. If multiple libraries are loaded, activate the intended category and select the correct prompt.
3. Check parsed sections, Step 4 controls, variable previews, original/customized state, and the prompt title. Step 4 is the Engine's variable-options source.
4. Review Validation Center and resolve errors before copying/exporting. Check required sections, exact token spelling, duplicate/undeclared variables, one mapping per variable, defaults/options membership, `applies`, conditional dependencies, unresolved placeholders, title/slug uniqueness, labels, alt text, and description.
5. A blocked Section 14 result is a stop condition. Correct the source Markdown and re-import; do not invent data or bypass the block.
6. Copy controls are context-specific. Confirm the selected prompt and displayed preview before copying. The Engine's local image attachments support its workflow/preview; they do not upload or host images in Blogger.

## 5. Create and attach image assets

1. Select the real source photo or create the raw/problem-state image described by Section 3. Preserve the original file.
2. Use Image Studio to select the prompt and copy the Before prompt only when needed to create the raw reference.
3. Use the original source as the reference for an editing tool. Apply the customized Section 6 prompt and, where supported and appropriate, Section 7 Negative Prompt. Keep identity, composition, and natural texture; compare candidates at full size and choose the approved After result.
4. Name Before and After assets with their explicit role suffixes. Do not rely on upload order; the Engine detects roles from filenames.
5. Create the separate thumbnail using Section 10 and both references. Keep the first attached image as BEFORE and the second as AFTER. Use a style preset only as desired; do not ask the tool to swap or alter the source subjects.
6. Attach assets in Image Studio, inspect role banners and previews, and resolve missing, duplicate, reversed, or ambiguous roles. Blogger image upload/insertion is a separate action.

## 6. Prepare Publisher fields

Open Blog Publisher for the selected prompt, confirm image-role status, and review the field mapping:

| Blogger destination | Source |
|---|---|
| Title | Section 1 |
| Thumbnail alt text | Section 4 |
| Before/After alt text | Section 5 |
| Public body | Sections 6 + 7 + 9 |
| Labels/category | Section 11 |
| Permalink | Section 12 |
| Search description | Section 13 |

Review title, category, labels, permalink, description, alt text, image pair, and Section 14 validation. The public Full Body is Sections 6 + 7 + 9; Section 3 is excluded. Section 14 is carried only as hidden metadata in the rich HTML payload, not as visible text. The Publisher may block copy for invalid image-role status or contract validation; resolve the source issue rather than bypassing it.

## 7. Locked Blogger post workflow

The body/metadata transfer workflow is locked:

**Engine → Copy Full Body → Blogger Compose View → Paste → Publish**

1. In the Engine, select the correct prompt, resolve validation issues, and use **Copy Full Body once**. Do not use separate metadata copying or manual HTML insertion.
2. The intended clipboard content is one complete rich payload: public body plus hidden Section 14 metadata in `text/html`; `text/plain` contains only the public body. Full Body must fail explicitly if rich clipboard writing is unavailable or rejected; it must not claim success via plain-text fallback.
3. In Blogger, paste directly into Compose View. Public content should be visible and metadata invisible. Set the title, insert/upload images, labels, permalink, search description, and alt text in their appropriate Blogger fields as part of composing the draft; these field operations do not replace or split the locked body/metadata paste operation.
4. If authorized to use a controlled draft, inspect HTML/source view without editing it. Verify the existing hidden DIV / JSON attribute is present, valid, and hidden in Compose View. Save the draft, leave the editor, reopen it, and check persistence and Theme resolution. Until that exact controlled round-trip is performed, Compose View compatibility is **NOT VERIFIED**.
5. Preview the draft for body, images, order, alt text, labels, permalink, description, and metadata visibility. Publish or schedule only with explicit owner authorization. Never edit an existing published post as a test.
6. After an authorized publication, verify the rendered post URL, homepage/category listing, and Universal Card actions. A rendered page alone does not prove metadata persistence or Compose View behavior.

## 8. Theme, Universal Card, and legacy behavior

- The Blogger XML Theme source contains public card/post behavior and a Shared Data Contract v1.0 resolver path. A local source/test result does not prove that this file is installed or functioning on the live blog.
- Universal Card is part of the Theme's presentation/action layer. The source contains Universal Card-related v2.1 version/badge text; that text does not establish which code is installed or prove live compatibility. Confirm its live listing, image, copy, and customization behavior in an authorized controlled test before describing a deployment as verified.
- **Controlled Theme setup (only after separate authorization):** first download/back up the active Blogger Theme. Install `Blogger XML Theme v1.0.xml` using the Blogger theme restore/editor workflow, never as post content. Preview the home/category listing and post page; verify cards and Customize Prompt on controlled test content, retain the prior Theme for rollback, and test both a legacy post and a new valid-contract post. These steps are a plan, not evidence that deployment or testing has occurred.
- Legacy posts should retain safe public rendering wherever possible. Contract-dependent defaults/resolution/copy require a valid Section 14 contract; missing or invalid mappings block those operations. Do not automatically migrate old posts, add inferred metadata, or change existing published post bodies.
- The metadata bridge is opt-in and requires explicitly supplied authoritative mappings. An unmapped post stays blocked for contract-dependent resolution. Any migration must be separately authorized and tested on a controlled copy/draft.
- Do not deploy the XML Theme or change Blogger settings under this guide alone. Theme deployment requires a separate authorization, a backup of the currently active Theme, a controlled preview, and a rollback plan.

## 9. Testing, backup, and release

### Before a code or template change

1. Confirm branch, HEAD, and complete working-tree status. Identify modified, staged, and untracked files before touching anything.
2. Preserve exact pre-change copies of files in scope. Do not overwrite unrelated working-tree changes or historical originals.
3. Record the baseline test result and verify the source/version actually under test.

### After a change

1. Run the relevant Engine parser/resolver tests, Section 14 validation cases, clipboard payload/failure tests, and Engine/Theme parity fixtures available in the repository. Report actual results; do not turn a failed or unrun test into a PASS.
2. Review the full diff for unintended changes. For a Theme XML change, validate XML well-formedness and use a controlled Blogger test if live compatibility is claimed.
3. Keep deployment, Blogger publication, and existing-post edits as separate authorization gates. Do not commit, push, deploy, or publish without explicit authorization.
4. Maintain a rollback copy and report which exact files and tests were involved. Restore only files under the approved scope; do not reset or clean unrelated work.

The local shared-contract suite currently expects `jsdom` at `/tmp/mgs-test/node_modules/jsdom`; provision that test dependency where needed. The suite's embedded-template equality test may fail while Engine's embedded Download Template remains stale. That failure must be reported, not hidden by changing the Engine during a template-only task.

## 10. Per-prompt checklist

### Authoring and resolution
- [ ] Correct prompt number and all 14 section headings/order.
- [ ] Dynamic count: only meaningful variables; no fixed-three assumption.
- [ ] Step 4 names/options match exact tokens in intended supported sections.
- [ ] Section 14 has exactly one valid mapping for every Step 4 variable, all three defaults, valid options/applicability, and a valid condition when Conditional.
- [ ] No unresolved placeholder, invented default, automatic migration, or Copy Anyway bypass.
- [ ] Correct Engine/library/prompt selected; Validation Center reviewed and blockers resolved.

### Assets and Publisher
- [ ] Before is the unedited/raw state; After is the approved final edit.
- [ ] Before/After roles and thumbnail are correctly named, attached, and previewed.
- [ ] Title, alt text, body, labels, permalink, description, and Section 14 status reviewed.

### Blogger draft/release
- [ ] Locked Full Body workflow used once; public content visible and hidden metadata not visible in Compose View.
- [ ] HTML/source shows the existing hidden metadata element intact; if not tested, status remains **NOT VERIFIED**.
- [ ] Draft preview reviewed; publishing explicitly authorized.
- [ ] After authorized publication, the post and relevant Universal Card are actually checked; do not claim verification without doing it.

## 11. AI/Agent operating instructions

Treat this guide and the repository's standalone Template, Engine, and Theme as separate artifacts. Before acting, establish the prompt, category, file version, branch, and Blogger stage intended. Prefer current files and executed tests to assumptions. Identify local/uncommitted files and preserve unrelated changes. Do not fabricate prompt content, defaults, mappings, labels, URLs, alt text, compatibility, or Blogger settings. Never invent a Section 14 mapping or claim that a test, upload, deployment, publication, live card, or Compose View round-trip succeeded unless it actually did. Preserve the locked Full Body workflow and existing metadata serialization. Keep legacy migrations, XML deployment, live-post edits, publishing, and Git operations behind their own explicit authorization. When changing code, make only the authorized narrow change, test it, review the complete diff, and report limitations plainly.
