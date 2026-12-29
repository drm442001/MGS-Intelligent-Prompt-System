# PROMPT LIBRARY TEMPLATE v5.2

## HEADER
Motion Graphics Studio branding: MGS Prompt Library Engine v2.5.6 Enterprise Production
Mission: Provide 50 high-quality, SEO-ready, Blogger-compatible AI photo editing prompts per category with exact 14-section structure, real texture preservation, and live customization via Step 4 variables.
Template version: v5.2 (compatible with legacy 9-section, locked 13-section, new 14-section)
Category information: Each file represents one category (e.g., Photo Retouch, Photo Cleaning, Color Grading, Wedding Edit). Primary category must be first label in Section 11, max 5 labels total.
Every prompt must follow these 14 sections. The engine also reads legacy 9-section and 13-section libraries. Variable count is dynamic per prompt: there is no required minimum or fixed maximum; declare only meaningful customization points.

---

# TEMPLATE GUIDE — READ BEFORE WRITING

## CATEGORY SELECTOR
Restore original category selector. Choose the primary category for this library. Primary category MUST be the first label in Section 11.
Selector rule: one primary category per prompt, max 5 labels total, primary first.

## CATEGORY BLOCK
Restore original category selector:
Choose the primary category for this library. Primary category MUST be the first label in Section 11.
Selector rule: one primary category per prompt, max 5 labels total, primary first.
Include original approved categories (use exactly as written):
- Photo Retouch
- Photo Cleaning
- Color Grading
- Wedding Edit
- HD Enhance
- AI Art
- Background Removal
- Portrait Editing
- Skin Retouch
- Object Removal
- Background Replacement
- Face Cleanup

## CATEGORY NAME BLOCK
Category Name Block — Use exact category name as primary label. This block defines the category for batch generation.
Format: Category: {Exact Category Name}
Example: Category: Photo Retouch
Primary label rule: Category Name Block value MUST match first label in Section 11.
Batch rule: One category per file, 50 prompts per category file.

## REFERENCE LINKS
Blog link: https://www.motiongraphicsstudio.com (replace with your Blogger blog URL)
Engine reference: Prompt Library Engine v2.5.6 Enterprise Production – https://github.com/drm442001/MGS-Intelligent-Prompt-System
GitHub raw placeholder: https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/YOUR_CATEGORY_PROMPTS.md
Output filename instructions:
- Before: {number} {Full Title} Before.jpg (e.g., 1 Professional High-End Skin Retouching Prompt Before.jpg)
- After: {number} {Full Title} After.jpg
- Thumb: {number} {Full Title}_cover.jpg (suffix options: _cover.jpg, cover.jpg, -cover.jpg, thumb.jpg, _thumb.jpg, -thumb.jpg)
- Use exact Before/After suffix for role detection, role detected from filename not upload order

## APPROVED LABELS
Restore the complete Approved Labels list. No category removed. No labels removed.
Primary labels (must be first in Section 11):
- Photo Retouch, Photo Cleaning, Color Grading, Wedding Edit, HD Enhance, Background Removal, Portrait Editing, Skin Retouch, Object Removal, Background Replacement, Face Cleanup, AI Art
Secondary labels (SEO, max 4 additional, lowercase slugs):
- skin-retouch, portrait-editing, blemish-removal, headshot-editing, wedding-editing, color-correction, hd-enhance, background-clean, background-removal, object-removal, ai-prompt, 2026-tutorial, before-after, photoshop-alternative, flux-prompt, firefly-prompt, midjourney-prompt, leonardo-prompt, stable-diffusion-prompt
Label rules: comma separated, no trailing comma, max 5 total, primary category first, lowercase slugs for secondary.

## DYNAMIC VARIABLE COUNT POLICY
Variable count is determined independently by each prompt’s real customization needs. There is no mandatory minimum and no fixed maximum: a prompt may use one, two, three, five, eight, twelve, or more meaningful variables. Do not add variables merely to reach a count. Each variable must edit a meaningful prompt element, be declared once in Section 9 Step 4, occur in the section(s) where it is intended to act, and have exactly one Section 14 mapping. A library may have different variable counts in different prompts.

## SECTION 14 GRAMMAR — RECOMMENDED VARIABLE DEFAULTS (Shared Data Contract v1.0)
Section 14 is the single source of truth for recommended defaults. It is parsed by Engine v2.5.6 and by the Blogger theme resolver. One line per Step 4 variable, in this exact grammar:
-> [VARIABLE NAME] | TYPE | applies: before, prompt, negative, thumb | before: VALUE | after: VALUE | copy: VALUE
Conditional example:
-> [HAIR LENGTH] | Conditional | applies: prompt, negative | when: [HAIR STYLE] = long | before: long hair | after: long hair | copy: long hair
Field rules:
- VARIABLE NAME: exact, case-sensitive [Name] token matching Section 9 Step 4. No empty names, no nested brackets, no duplicates.
- TYPE: exactly one of Prompt-Specific, Reusable, Conditional.
- applies: comma-separated list of before, prompt, negative, thumb, all, or none. all = before, prompt, negative, thumb. none = not applicable anywhere. A variable used in a section not listed in applies is an invalid mapping and blocks copying.
- when: required only for Conditional. Format: [OTHER VAR] = VALUE, [OTHER VAR] != VALUE, [OTHER VAR] is set, or [OTHER VAR] is not set. If the condition is false the variable is not applicable for that copy: its token is removed and it does not block. If the condition cannot be evaluated, copying is blocked.
- before / after / copy: all three are required for every variable, even when a context is not in applies. before = BEFORE_DEFAULT (Section 3 Before Image Prompt). after = AFTER_DEFAULT (final/customized prompt context). copy = COPY_DEFAULT (direct copy). Values are trimmed, non-empty, and must not be N/A, none, null or undefined. Values must not contain unescaped |. Escape a literal pipe as \|.
- Defaults must be valid: when Step 4 declares options, a Section 14 default must be one of those options (manual Custom Values in the UI are the only exception). The Engine never substitutes the first Step 4 option. A missing, invalid, unmapped or unresolved default blocks copying with a clear error naming the variable and section. No Copy anyway bypass. No stripping of unresolved placeholders.
- Section 14 is private metadata. It is never shown in the public body. The single Copy Full Body operation carries the public body and the existing hidden Shared Data Contract v1.0 element together; paste directly into Blogger Compose View. Metadata must remain invisible in Compose View and preserved in HTML view. Do not copy metadata separately or insert it manually. Blogger Compose View persistence remains unverified until a controlled draft round-trip test is completed.

## ENGINE v2.5.6 RUNTIME COMPATIBILITY NOTES
The Engine extracts Step 4 definitions from the Section 9 block headed “Step 4: Customize these variables” and parses Section 14 using the existing Shared Data Contract v1.0 grammar above. Defaults must match the declared Step 4 options; an approved Manual Custom Value is entered by the user in the UI and does not repair missing/invalid metadata. Use exact case-sensitive tokens and complete Section 14 mappings. For reliable validation, each declared variable must occur in at least one Engine-recognized target section: Section 3, Section 6, or Section 10. The current Engine validation reports a variable used only in another section (for example, Section 7) as having no target. Such additional use is supported only when that variable also has an occurrence in a recognized target and its `applies` scope allows the requested context. Do not imply that Section 7-only or Section 9-only variables are supported by the current Engine. Keep Section 14 private and let the existing Publisher/Theme metadata path handle it.

## RULES
Restore all original rules. Do not remove formatting instructions.
Rule 1: Every prompt must follow 14 sections in locked order 1-14. Section headings must be exactly **1 · POST TITLE** etc. with bold and middle dot. Legacy 9-section and 13-section libraries remain readable.
Rule 2: Engine also reads legacy 9-section and 13-section libraries (backward compatible). Legacy keys: title, before, altBefore, altAfter, prompt, negative, howto, labels, permalink, search.
Rule 3: Section 1 POST TITLE — SEO title, 50-60 characters, unique per library, no duplicate titles.
Rule 4: Section 2 INTRODUCTION — 2-3 sentences, 40-60 words TOTAL, no bracket variables, compelling blog opening.
Rule 5: Section 3 BEFORE IMAGE PROMPT — Show the PROBLEM/RAW state, Aspect Ratio: 3:2, photorealistic, describe lighting, flaws, background, camera. Use exact Step 4 tokens only for elements intentionally customizable in Section 3; do not require every variable to appear here.
Rule 6: Section 4 ALT TEXT - THUMBNAIL IMAGE — SEO alt text for 1200x630 thumbnail, max 125 characters, include before after keywords.
Rule 7: Section 5 ALT TEXT - BEFORE / AFTER IMAGES — Before Image Alt: [describe raw state] / After Image Alt: [describe finished result], each 20-125 chars.
Rule 8: Section 6 PROMPT — MAIN AI PROMPT, minimum 100 words. Use exact case-sensitive Step 4 tokens for the variables intended to customize Section 6; variables used only in other supported sections need not appear here.
Rule 9: Section 7 NEGATIVE PROMPT — What to avoid, minimum 30 words, comma separated artifacts like plastic skin, waxy, blurred pores.
Rule 10: Section 8 COMPATIBLE AI TOOLS — Recommended / Suitable / Limited / Not recommended, engine never invents this list, list 4-7 tools with accurate compatibility.
Rule 11: Section 9 HOW TO USE THIS PROMPT — Step 1-6, Step 4 is the source of truth for a prompt-specific, dynamic number of variables. Use one declaration per meaningful variable, exact case-sensitive names and a useful option list; no variable count or fixed option count is required. Include Expected Output, Tips & Variations, and Tool-specific tips.
Rule 12: Section 10 THUMBNAIL IMAGE GENERATOR PROMPT — Optional, if absent engine shows labelled GENERATED fallback using preset (Premium Dark, Cinematic Gold, Neon Purple, Minimal Clean), 1200x630 spec, must include FIRST attached image = BEFORE and SECOND attached image = AFTER placeholders.
Rule 13: Section 11 LABELS (SEO) — Primary category first, max 5 labels, comma separated, no trailing comma.
Rule 14: Section 12 PERMALINK — lowercase-hyphenated-slug, a-z0-9 and hyphen only, unique per library, no year in slug, 70 chars max.
Rule 15: Section 13 SEARCH DESCRIPTION — 120-150 characters exactly, no bracket variables, SEO summary,include main benefit.
Rule 16: Before/After image filenames must contain Before/After suffix, role detected from filename not upload order, support jpg/jpeg/png/webp.
Rule 17: Thumbnail suffix default _cover.jpg, options: _cover.jpg, cover.jpg, -cover.jpg, thumb.jpg, _thumb.jpg, -thumb.jpg.
Rule 18: Full Body public content = Sections 6+7+9 only; Section 3 is never included. Copy Full Body also carries hidden Section 14 metadata in the same clipboard operation; paste once into Blogger Compose View.
Rule 19: No HTML markup in prompt text, escape before Blogger, no <script>.
Rule 20: Section 14 RECOMMENDED VARIABLE DEFAULTS — one line per Step 4 variable using the Section 14 grammar below. All three defaults (before / after / copy) are required for every variable. Types: Prompt-Specific, Reusable, Conditional. Conditional variables must include a when: condition. Missing, invalid, unmapped or unresolved defaults block copying in Engine v2.5.6 and on Blogger. Section 14 is never visible in the public body; Copy Full Body carries it as the existing hidden Shared Data Contract v1.0 element.
Formatting instructions: Keep ** bold for headings, keep line breaks, keep Aspect Ratio: 3:2 note, keep Before Image Alt: / After Image Alt: prefixes.

## CHECKLIST
Restore full checklist:
- [ ] 14 sections present in locked order 1-14 with exact **N · LABEL** headings (legacy 9/13-section files still import)
- [ ] Introduction 2-3 sentences 40-60 words no [Variable]
- [ ] Before Image Prompt shows PROBLEM/RAW 3:2 aspect ratio with [Variable] placeholders
- [ ] Thumbnail alt max 125 chars includes before after keywords
- [ ] Before/After alt present 20-125 chars each with Before Image Alt: / After Image Alt: prefixes
- [ ] Prompt >=100 words contains every Step 4 [Variable] exact token
- [ ] Negative Prompt >=30 words comma separated artifacts
- [ ] Compatible AI Tools 4-7 tools with Recommended/Suitable/Limited/Not recommended accurate compatibility no fake
- [ ] How To Use Step 1-6 with Step 4 Customize block using -> [Name] = values, Expected Output, Tips & Variations
- [ ] Thumbnail Generator Prompt 1200x630 spec with FIRST attached image = BEFORE and SECOND attached image = AFTER placeholders or leave empty for GENERATED
- [ ] Labels max 5 primary first comma separated no trailing comma complete list
- [ ] Permalink lowercase-hyphenated-slug unique no year 70 chars max
- [ ] Search Description 120-150 chars exactly no [Variable]
- [ ] Variable count is prompt-specific and justified; every Step 4 variable is used in its intended supported section(s) with exact case-sensitive tokens (do not require every variable in Sections 3 and 6)
- [ ] No duplicate titles or permalinks in same library
- [ ] No HTML markup <script> etc.
- [ ] Before/After filenames contain Before/After suffix jpg/jpeg/png/webp
- [ ] Thumbnail suffix valid _cover.jpg etc.
- [ ] Section 14 present with one grammar line per Step 4 variable; type, applies, before, after, copy all present; Conditional has when:
- [ ] Section 14 defaults are valid Step 4 options (or explicit custom values); no missing/invalid/unmapped defaults
- [ ] Full Body public content = S6+S7+S9; S3 excluded; hidden S14 metadata carried by the same Copy Full Body operation

## BATCH INSTRUCTIONS
Restore original Batch Instructions:
- Generate 50 prompts per category file, numbered Prompt #1 to Prompt #50.
- Each prompt block starts with ## Prompt #N and contains exact 14 sections.
- Keep --- separator between prompts for readability.
- Do not mix categories in one file, one primary category per file.
- Primary category must be first label in Section 11 for every prompt in batch.
- Validate batch import in Prompt Library Engine v2.5.6 – 0 errors before export. Section 14 defaults must parse with 0 errors.
- Batch naming: {Category}-Prompts.md (e.g., Photo-Retouch-Prompts.md)

## TEMPLATE INSTRUCTIONS
Restore output instructions and template usage:
1. Copy this template file and rename to your category, e.g., Photo-Retouch-Prompts.md
2. Replace Prompt #1 content with your own, keep section headings exactly as **1 · POST TITLE** etc.
3. Duplicate ## Prompt #N blocks for prompts #2-50, increment number.
4. Keep --- separator between prompts optional but recommended for readability.
5. Use exact [VARIABLE] placeholders only in sections where each element should be customized; Section 3 and Section 6 may use different subsets.
6. Determine the variable count independently for each prompt. Declare each meaningful variable once in Section 9 Step 4 using -> [VARIABLE NAME] = option / another useful option; do not force a minimum, maximum, or fixed number of options.
7. Define exactly one Section 14 mapping for every Step 4 variable using the existing grammar (type, applies, before, after, copy; when: for Conditional). Make each default a declared option unless the user explicitly chooses an approved Manual Custom Value.
8. Test import in Prompt Library Engine v2.5.6 — Validation Center shows errors/warnings.
9. Export library HTML and Blog Publisher Full Body only after 0 errors.

## FINAL DELIVERY
Restore output instructions:
1. Save file as {Category}-Prompts.md (e.g., Photo-Retouch-Prompts.md)
2. Ensure file starts with # {Category} Prompts (1-50) and --- separator
3. Each prompt block starts with ## Prompt #N and contains 14 sections
4. Test import in Prompt Library Engine v2.5.6 Enterprise Production – Validation Center must show 0 errors
5. Export library HTML via Download library HTML – verify populated cards no NaN
6. Copy Full Body = public Sections 6+7+9 plus hidden Section 14 metadata in the same clipboard operation
7. Export Universal Card JSON via Download Universal Card JSON – verify 8-field mapping
8. Generate Before/After images using Section 3 and Section 6 prompts, name with Before/After suffix jpg/jpeg/png/webp
9. Generate thumbnail using Section 10 prompt + attached Before/After images, use Premium Dark/Cinematic Gold/Neon Purple/Minimal Clean preset
10. In Blogger use the locked workflow: Engine → Copy Full Body → Blogger Compose View → Paste → Publish. The one clipboard operation carries public body plus hidden Section 14 metadata. Confirm the public content is visible and metadata is not visible in Compose View. Do not copy metadata separately or insert it manually. HTML view should retain the existing hidden DIV / JSON attribute format; Compose View round-trip is NOT VERIFIED until a controlled draft test.

## HELP TEXT
How to write good prompts, common mistakes, template usage:
- Be specific about problem state in Before Image Prompt: lighting, flaws, background, camera.
- In main Prompt, describe workflow step-by-step, preserve identity, pores, texture, highest practical resolution.
- Negative Prompt: list plastic skin, waxy, blurred pores, distorted features, watermark.
- Compatible AI Tools: test each tool, mark Recommended if it keeps texture, Suitable if low denoise, Limited if blunt, Not recommended if re-renders.
- How To Use: Step 1 high-res export, Step 2 paste prompt low strength, Step 3 3:2 crop, Step 4 customize, Step 5 generate 3-4 variations compare at 100%, Step 6 refine with negative.
- Labels: primary category first, then 2-4 SEO secondary, max 5.
- Permalink: mirror title without year, lowercase hyphens.
- Search Description: compelling 120-150 chars, include main benefit.
Common mistakes:
- Introduction >60 words or <40 words
- Missing [Variable] in Section 6 but declared in Step 4
- Step 4 using = without -> or missing brackets
- Labels >5 or primary not first
- Permalink with uppercase or spaces
- Search Description <120 or >150 chars

## ADD NEW v2.5 FEATURES ONLY - Append without removing old content

### Customize Prompt Rules
Customize Prompt — Engine provides live customization panel above Before Image Prompt (LOCKED UI: Section 2 < Customize < Section 3).
Step 4 variables: Engine parses ONLY Section 9 Step 4 block as source of truth.
Format: -> [VARIABLE NAME] = allowed value / another value / third value
Supports ->, -, •, bullet prefixes, with or without backticks around [Variable].
[] placeholder rule: Use exact [VARIABLE NAME] token case-sensitive in Section 3 and Section 6 and Section 10 if needed. Replace exact [] placeholders, replace every occurrence, longest name first.
Custom Value rule: Engine creates dropdown with all values plus Custom Value option, textbox appears only when Custom Value selected, preserves per prompt, Reset to original clears.
Unresolved bracket placeholders remain literal and block strict copy when a required mapping is missing; do not assume an implicit or first-option default. Replacement starts only after a valid Step 4 selection or an explicitly entered approved Manual Custom Value.
Replacement is exact token match every occurrence in Section 3, Section 6, Section 10.
Longest variable name replaced first to avoid [Subject] eating [Subject Name].
3 consolidated copy buttons: Copy Before Prompt, Copy Prompt + Negative, Copy Thumbnail Prompt. Each copies the current displayed preview.
Variables only from Section 9 Step 4, not from random bracket text elsewhere.
Example: -> [SUBJECT TYPE] = young woman / male executive / bridal close-up

### AI Tool Naming Rules
Use exact tool names as approved:
- ChatGPT Images
- Adobe Firefly
- Leonardo
- Flux
- Midjourney
- Stable Diffusion
Format: - {Tool Name} — {Recommended/Suitable/Limited/Not recommended}; {reason}
Example: ChatGPT Images — Recommended; best fit for instruction-based skin work while rest of frame stays untouched.
- Adobe Firefly — Recommended; Photo mode keeps texture.
- Leonardo — Suitable; Canvas inpainting low strength.
- Flux — Suitable; Flux.1-dev guidance 3.5.
- Midjourney — Limited; style raw needs low stylize.
- Stable Diffusion — Suitable; img2img CFG 7-8 denoise 0.3-0.5.
Exact naming: ChatGPT Images, Adobe Firefly, Leonardo, Flux, Midjourney, Stable Diffusion.

### AI Compatibility Rule
AI Compatibility Rule — Accurate compatibility.
Accurate AI Tool Compatibility: Test each tool, mark Recommended if it keeps texture and identity, Suitable if low denoise inpaint, Limited if blunt, Not recommended if re-renders whole face.
No fake compatibility: Engine never invents compatibility list, only uses what author declares in Section 8.
Do not mark all tools as Recommended, be honest about limitations.

### Search Description Rule
Search Description Rule — 120–150 characters exactly, measured, no bracket variables.
Do not stuff year in search description unless needed, avoid year stuffing >2 times across title/intro/search. 
Include main benefit and keywords: e.g., High-end AI skin retouching prompt that removes blemishes and shine while keeping real pores.
Search Description Rule 120-150 characters.

### Resolution Rule
Resolution Rule — Use "highest practical resolution supported by selected AI tool."
Highest practical resolution wording: Finish with "seamless editing at the highest practical resolution supported by selected AI tool and photorealistic natural texture" or similar.
Do not claim fixed 8K unless tool supports, use highest practical resolution phrasing.
Include photorealistic, natural texture, print-ready where appropriate.
Resolution Rule exact phrase: "highest practical resolution supported by selected AI tool."

---

## Prompt #1

**1 · POST TITLE**
Natural Portrait Retouching with Real Skin Texture
**2 · INTRODUCTION**
Use a controlled portrait retouching workflow to soften visible distractions without erasing the subject’s identity. This guide emphasizes realistic skin texture, clean tonal transitions, and a natural finish suitable for editorial or personal photography.
**3 · BEFORE IMAGE PROMPT**
Create a raw, photorealistic 3:2 portrait of [SUBJECT TYPE] against a [BACKGROUND TYPE], lit by [LIGHTING STYLE], with visible [SKIN CONDITION]. Preserve natural identity and realistic texture; show the unretouched starting state.
**4 · ALT TEXT - THUMBNAIL IMAGE**
Before and after natural portrait retouching with preserved skin texture
**5 · ALT TEXT - BEFORE / AFTER IMAGES**
Before Image Alt: Portrait with visible blemishes and flat window light
After Image Alt: Naturally retouched portrait with realistic skin texture
**6 · PROMPT**
Retouch this [SUBJECT TYPE] while preserving the person’s identity, expression, proportions, and natural skin texture. Keep the [BACKGROUND TYPE] composition and the [LIGHTING STYLE] character consistent with the source. Correct [SKIN CONDITION] with a [RETOUCHING INTENSITY] approach: use localized, non-destructive adjustments, retain pores and fine detail, and avoid smoothing unaffected areas. If the subject is an individual portrait, preserve the selected [EYEWEAR] accurately without changing its frame shape or reflections. Keep edges clean, color natural, and tonal transitions realistic. Do not add objects, alter facial features, or create artificial symmetry. Finish with photorealistic detail at the highest practical resolution supported by the selected AI tool.
**7 · NEGATIVE PROMPT**
Avoid plastic skin, waxy smoothing, erased pores, blurred detail, distorted facial features, altered identity, artificial symmetry, harsh halos, oversaturation, color banding, fake highlights, crunchy sharpening, unwanted makeup, changed eyewear, added objects, text, logos, and watermarks.
**8 · COMPATIBLE AI TOOLS**
Adobe Firefly — Suitable; ChatGPT Images — Suitable; Flux — Suitable; Midjourney — Limited; Stable Diffusion — Suitable; Leonardo — Suitable
**9 · HOW TO USE THIS PROMPT**
Step 1: Export source portrait at highest resolution and crop to head-and-shoulders.
Step 2: Upload into img2img or Generative Edit, paste this prompt, keep edit strength low.
Step 3: Frame everything at 3:2 landscape.
Step 4: Customize these variables:
  -> [SUBJECT TYPE] = individual portrait / couple portrait
  -> [BACKGROUND TYPE] = plain studio / garden / city street
  -> [LIGHTING STYLE] = flat window light / soft window light / warm sunset light
  -> [SKIN CONDITION] = visible blemishes / mild redness / uneven tone
  -> [RETOUCHING INTENSITY] = subtle / moderate / strong
  -> [EYEWEAR] = eyeglasses / sunglasses / no eyewear
Step 5: Generate 3-4 variations and compare at 100% zoom.
Step 6: Refine using negative prompt if needed.

**Expected Output:**
→ Even skin tone
→ Preserved pores

**Tips & Variations:**
• Natural skin texture
• Sharp focus

Tool-specific tips:
• ChatGPT Images: Upload reference + photorealistic high detail
• Adobe Firefly: Photo content type subtle strength
• Stable Diffusion: img2img CFG 7-8 denoise 0.3-0.5
• Midjourney: --ar 3:2 --v 6.0 --style raw
• Flux: Flux.1-dev guidance 3.5
• Leonardo: Canvas inpainting low strength
**10 · THUMBNAIL IMAGE GENERATOR PROMPT**
Create a 1200x630 editorial before-and-after portrait thumbnail with a clean center divider, restrained warm-neutral color, readable title space, and faithful source imagery. FIRST attached image = BEFORE and SECOND attached image = AFTER. Do not alter identity or add unsupplied text.
**11 · LABELS (SEO)**
Photo Editing, Photo Retouch, skin-retouch, portrait-editing
**12 · PERMALINK**
natural-portrait-retouching-skin-texture
**13 · SEARCH DESCRIPTION**
Retouch portraits naturally with realistic skin texture, balanced tones, and careful detail while preserving identity and expression.

**14 · RECOMMENDED VARIABLE DEFAULTS**
-> [SUBJECT TYPE] | Reusable | applies: before, prompt | before: individual portrait | after: individual portrait | copy: individual portrait
-> [BACKGROUND TYPE] | Reusable | applies: before, prompt | before: plain studio | after: garden | copy: garden
-> [LIGHTING STYLE] | Reusable | applies: before, prompt | before: flat window light | after: soft window light | copy: soft window light
-> [SKIN CONDITION] | Prompt-Specific | applies: before, prompt | before: visible blemishes | after: mild redness | copy: mild redness
-> [RETOUCHING INTENSITY] | Prompt-Specific | applies: prompt | before: moderate | after: moderate | copy: moderate
-> [EYEWEAR] | Conditional | applies: prompt | when: [SUBJECT TYPE] = individual portrait | before: eyeglasses | after: eyeglasses | copy: eyeglasses
