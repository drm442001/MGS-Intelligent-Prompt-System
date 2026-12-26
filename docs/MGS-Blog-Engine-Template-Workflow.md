# MGS Prompt Library: End-to-End Workflow Guide

**Purpose:** A standalone operating guide for a person, AI assistant, or AI agent working with the MGS Prompt Library Engine, prompt template, image assets, and Blogger blog. Read this guide before creating, validating, exporting, or publishing a prompt.

**Workflow at a glance:**

`Template → category prompt library (.md) → Engine validation/customization → Before/After image creation → thumbnail creation → Blogger Publisher fields + private contract → Blogger post → preview/verify → publish → public post and Universal Card`

---

## 1. System map and source of truth

| Component | What it is | What it owns |
|---|---|---|
| **Template v5.2** (`Template v5.2.md`) | Authoring specification and reusable Markdown starter | Prompt structure, required fields, Step 4 variable definitions, Section 14 defaults, image naming and quality rules |
| **Prompt Library Engine v2.5.6** (`Prompt Library Engine v2.5.6.html`) | Self-contained HTML workbench | Imports libraries, parses and validates prompts, provides variable controls and previews, tracks image attachments by role, and prepares Blogger field values/private metadata |
| **Blogger Theme v1.0** (`Blogger XML Theme v1.0.xml`) | Runtime theme for the blog | Renders published posts and Universal Cards; provides card copy/customization UI; reads the private Shared Data Contract when present |
| **Category library** (`{Category}-Prompts.md`) | Authored content file; normally one category and up to 50 prompt records | The actual prompt content and metadata for each prompt |
| **Generated image files** | Before source, edited After result, and thumbnail | Visual assets that must be uploaded/inserted into the Blogger post; the Engine can preview/assign local image files but is not the external image-generation model or Blogger uploader |

**Version pairing:** use Template v5.2 with Engine v2.5.6 and the v1.0 Blogger theme when creating a new 14-section post with live customization. The Engine can import legacy 9- and 13-section libraries, but those do not automatically gain the complete v5.2/Section 14 behavior. Preserve the original source library; make and test edits in a working copy.

**Important boundaries:**
- The Engine does not itself generate image pixels. Use an image-generation/editing tool for that work, then attach the resulting files in Image Studio for role checks and previews.
- The Engine prepares/copies Blogger content and contract markup; it does not log in to Blogger or publish the post for you.
- A post can be visible without the private contract, but the Section 14 contract is required for the intended contract-driven defaults and live Customize Prompt behavior on new posts.
- The Publisher's **Full Body** textarea is the public Sections 6 + 7 + 9 value. On supported browsers its **Copy Full Body** action can place rich HTML containing the hidden contract alongside that body; the dedicated **Copy Blogger Metadata** button copies the contract by itself. Inspect what was pasted into Blogger HTML view and ensure there is one valid hidden contract element, not visible raw Section 14 text or duplicate metadata.

---

## 2. Make a prompt library from the template

1. Download or copy **Template v5.2**. Save a category-specific working file, for example `Wedding-Edit-Prompts.md` or `Photo-Retouch-Prompts.md`.
2. Keep the template's required heading names and order. Use one category per library. The template's batch target is Prompt #1 through Prompt #50; each prompt is a separate `## Prompt #N` record.
3. Fill each prompt's sections:
   - **1 Post Title:** unique, search-friendly title.
   - **2 Introduction:** short public-facing opening.
   - **3 Before Image Prompt:** instructions for generating or describing the raw/problem-state image. It is not part of the public Full Body.
   - **4 Thumbnail Alt Text** and **5 Before/After Alt Text:** descriptive accessibility/SEO text for the image assets.
   - **6 Prompt:** the main editing instructions. Include every variable token used by Step 4, in the exact bracket spelling, e.g. `[LIGHTING FEEL]`.
   - **7 Negative Prompt:** undesired results/artifacts to avoid.
   - **8 Compatible AI Tools:** only list tools and compatibility claims that have been assessed; the Engine does not invent this list.
   - **9 How To Use This Prompt:** user instructions. Put the variable dropdown declarations in its **Step 4: Customize these variables** block, for example `-> [LIGHTING FEEL] = soft window light / beauty dish / golden-hour glow`.
   - **10 Thumbnail Image Generator Prompt:** describe the 1200×630 composition and explicitly identify the first reference as BEFORE and second as AFTER. It may be omitted; the Engine then shows a generated preset fallback.
   - **11 Labels:** primary category first, no more than five total.
   - **12 Permalink:** unique lowercase hyphen slug, maximum 70 characters, without a year.
   - **13 Search Description:** 120–150 characters; avoid bracket variables.
   - **14 Recommended Variable Defaults:** one mapping per Step 4 variable, following the exact grammar below.
4. Keep variable names and tokens consistent. Section 9 Step 4 declares allowed choices; bracket tokens appear in applicable prompts. Section 14 maps each variable to the before, after, and direct-copy defaults. They have different jobs; do not omit either definition for a modern library.
5. Follow the template's writing guidance: the Before prompt describes the raw state, the main prompt explains the edit while protecting identity and natural texture, and the negative prompt calls out failure modes.

### Section 14 format (Shared Data Contract v1.0)

Use one line per variable, matching the Step 4 name exactly:

```text
-> [VARIABLE NAME] | TYPE | applies: before, prompt, negative, thumb | before: VALUE | after: VALUE | copy: VALUE
```

Allowed types are `Prompt-Specific`, `Reusable`, and `Conditional`. `applies` declares where the variable is valid (`before`, `prompt`, `negative`, `thumb`, `all`, or `none`). Every mapping requires valid `before`, `after`, and `copy` values. A Conditional mapping also requires a `when:` expression, for example:

```text
-> [HAIR LENGTH] | Conditional | applies: prompt, negative | when: [HAIR STYLE] = long | before: long hair | after: long hair | copy: long hair
```

Defaults should be valid Step 4 options unless intentionally supplied as a UI custom value. Missing, invalid, unmapped, disallowed, or unresolved values are validation/copy blockers, not prompts for an agent to silently guess. Do not put Section 14 into visible post copy. The Publisher generates the private metadata element that carries it to Blogger.

---

## 3. Import and validate in Prompt Library Engine

1. Open `Prompt Library Engine v2.5.6.html` in a modern browser (or use the deployed Engine if your team has one).
2. In **Prompt Library**, drag and drop the `.md` library, choose it with **Choose .md file(s)**, or paste Markdown and choose **Load pasted content**. The Engine supports multiple libraries; activate the correct category library before editing.
3. Select a prompt from the list. Inspect the parsed sections, current/original versus customized mode, and Step 4 controls. The Engine treats the Section 9 Step 4 block as the variable-options source of truth.
4. Review **Validation Center** in the Blog Publisher tab before export. Resolve errors first. Pay special attention to:
   - required sections and title;
   - exact bracket-token matches and Step 4 declarations;
   - every Section 14 mapping, its type/applies/default fields, and conditional dependencies;
   - title/slug uniqueness, category and labels, alt text, and search-description requirements;
   - whether Full Body excludes Section 3 and private Section 14.
5. Do not proceed with a prompt whose Section 14 resolution is blocked. Correct the source Markdown, reload, and validate again. Keep warnings visible and make deliberate decisions rather than letting an agent invent missing facts.
6. The Engine's copy buttons copy the displayed/selected values. Its Image Studio and Publisher work per selected prompt; confirm the selected prompt title before copying or attaching assets.

---

## 4. Create and attach the Before, After, and thumbnail assets

### 4.1 Understand the three image roles

- **Before** is the original/raw source image showing the initial state. Do not label an edited result as Before.
- **After** is the final edited result made from the Before/source image using Section 6 and, where appropriate, the Negative Prompt and selected variable values.
- **Thumbnail** is a separate 1200×630 blog/card visual. Create it using Section 10 (or the Engine's generated style-preset prompt) and both references. It is not a replacement for the full-size Before and After assets.

### 4.2 Generate or edit outside the Engine

1. Choose the real source photo or create the raw/problem-state image according to Section 3. Preserve the source as an unchanged file.
2. In the Engine's **Image Studio**, choose the correct prompt. Customize variables if needed and copy the displayed Before prompt. Use it in the image tool only when you need to create a raw reference image; otherwise the existing original photo is the Before asset.
3. Use the original source as the reference/input to an image-editing tool. Copy the customized Section 6 main prompt and, if supported/appropriate, the Negative Prompt. Keep the intended identity, composition, and natural texture. Generate candidates, compare at full size, and select the final edit as the After image.
4. Give files recognizable role suffixes. Examples:
   - `1 Professional Portrait Before.jpg`
   - `1 Professional Portrait After.jpg`
   - `1 Professional Portrait_cover.jpg`

   Supported image suffix formats include JPG/JPEG, PNG, and WebP. Before/After role is detected from the filename suffix, not upload order. Thumbnail names should use a supported ending such as `_cover.jpg`, `cover.jpg`, `-cover.jpg`, `thumb.jpg`, `_thumb.jpg`, or `-thumb.jpg`.
5. Generate the thumbnail in an image tool with Section 10 and the Before and After references. Use a preset style such as Premium Dark, Cinematic Gold, Neon Purple, or Minimal Clean when desired. Make the two sides visually faithful to the supplied images; do not ask the generator to edit or swap the source images.
6. In Engine **Image Studio**, select the prompt and choose **Add Before / After images**. Select the correctly named files; the Engine assigns roles from filenames. It can also accept/assign a thumbnail through its thumbnail controls. Inspect the preview and role banner. Resolve missing, duplicate, reversed, or undetected roles; do not rely on selection order.
7. Keep the final files organized per prompt. The Engine's local image attachment is for its workflow/preview; upload the assets to Blogger separately when composing the post. Do not assume that choosing a file in the Engine uploads it to Blogger or permanently hosts it.

---

## 5. Prepare Blogger content in the Engine Publisher

1. Open **Blog Publisher** for the selected prompt. Confirm the image pair is verified and the role is not reversed/conflicted. The Publisher may block copying when roles are invalid.
2. Review the Blogger field mapping and edit values only when needed. The key mapping is:

   | Blogger destination | Template source / Engine Publisher field |
   |---|---|
   | Post title | Section 1 / Prompt Title |
   | Thumbnail alt text | Section 4 / Thumbnail Alt |
   | Before image alt text | Section 5 / Before Alt |
   | After image alt text | Section 5 / After Alt |
   | Public post body | Sections 6 + 7 + 9 / Prompt + Negative + How To Use |
   | Category/labels | Section 11 / approved Category and Labels |
   | Permalink | Section 12 / Permalink |
   | Search description | Section 13 / Search Description |

3. Ensure the selected primary category is valid. Keep it first among a maximum of five total labels. Confirm the generated/edited permalink is unique and canonical; the Publisher can auto-generate a slug from the title and shows metadata validation.
4. **Full Body is Sections 6 + 7 + 9 only.** Section 3 is an image-generation instruction, not public blog copy. Section 14 is private metadata, not public text. Do not paste either into visible post body.
5. Copy the Publisher's **Shared Data Contract v1.0** / **Copy Blogger Metadata** element separately. It is an XML-safe hidden metadata element; preserve it exactly. It associates the Section 14 variable names/defaults with the post so the Blogger theme can offer contract-backed Customize Prompt choices.
6. Use **Validation Center** and the Publisher checklist. Prefer zero errors before copying/publishing. Confirm title, category/labels, body, alt text, permalink, search description, image pair, and Section 14 data. Resolve any contract or role errors at the source rather than bypassing them.

---

## 6. One-time Blogger theme setup

This is a one-time setup (and should be repeated only when intentionally updating the theme):

1. In Blogger, back up/download the currently active theme before changing it.
2. Install the repository's `Blogger XML Theme v1.0.xml` through Blogger's theme restore/upload workflow, or apply it through the Blogger theme editor according to the Blogger interface available to the account. Do not paste the XML theme into a post.
3. Preview the blog before saving/activating the theme. Confirm the home/category Universal Cards and a post page render, and that Customize Prompt opens for a test post. Keep a rollback copy of the previous theme.
4. After an update, test one legacy post and one new contract-backed post. The former checks backward compatibility; the latter checks Step 4 options and Section 14 defaults.

The Engine prepares content; the actual post is created in Blogger.

## 7. Create and publish the Blogger post

1. In Blogger, open the correct blog and create a **New post**.
2. Copy the Engine Publisher's **Prompt Title** into Blogger's title field.
3. Add the public text from **Full Body** (Sections 6 + 7 + 9). Use the Blogger Compose editor for readable paragraphs/headings, or HTML view when placing the supplied private metadata. Keep Section 3 and Section 14 out of the visible body.
4. Upload/insert the final images in Blogger. Add the original Before and edited After images where the post's before/after demonstration should appear; set their corresponding Section 5 alt text. Use the thumbnail asset for the post/card hero image as appropriate and set Section 4 thumbnail alt text. The theme uses post imagery for its hero/card presentation; check the actual preview because Blogger's first-image/thumbnail behavior can affect which image is selected.
5. Set Blogger labels using the Publisher's Category/Labels value (primary category first; up to five total). Set the custom permalink from Section 12 and the search description from Section 13 using Blogger's post settings.
6. Switch to Blogger **HTML view** and paste the complete Publisher-generated Shared Data Contract element into the post HTML. Keep it intact and hidden from readers; do not paste the raw Section 14 Markdown into the visible text. Return to Compose view only if Blogger preserves the hidden element; re-check HTML view before publishing if uncertain.
7. Preview the draft. Confirm the title, body, image order, alt text, thumbnail/hero, category labels, slug, and description. Check that private metadata is not visible. Verify the Before image is genuinely raw and the After image is the chosen edited result.
8. Publish (or schedule) the post. Publishing is a Blogger action; the Engine does not perform it.
9. Open the published post URL and verify the rendered post page. Visit the homepage and the relevant category/label page to confirm the Universal Card appears. The Blogger theme supplies post-page presentation, card navigation, and Customize Prompt. If a new post's dropdown/live preview does not behave as expected, check the hidden contract in the post HTML, exact variable names/defaults, theme version, and prompt text before changing code.

---

## 8. What a reader sees and how Customize Prompt works

- On public listing/home/category pages, the Blogger theme renders prompt cards from published posts. The card exposes its title, image/preview, and available actions according to the theme.
- On the post page, the theme displays the post and its prompt experience. Readers can open **Customize Prompt** when the post has usable variables.
- For a new contract-backed post, the theme reads the hidden Shared Data Contract v1.0, builds each variable's options from the contract, initializes valid Section 14 defaults, and updates the preview when the reader changes a dropdown or enters a custom value.
- Section 14 `applies` restrictions and required defaults govern whether a value is usable for a particular prompt section. The resolver must not silently invent defaults or claim a blocked copy succeeded.
- Legacy posts without a contract continue through legacy parsing/fallback behavior. Do not add fake Section 14 metadata to a legacy post unless the mapping is explicitly authored and validated.
- A visible post with no dropdown may simply have no Step 4 variables. A post intended for Section 14 customization needs both the Step 4 declarations and the valid hidden contract element.

---

## 9. Reusable per-prompt checklist

### Authoring and Engine
- [ ] Working category library has the correct prompt number/title and required sections.
- [ ] Section 3 describes the raw state; Section 6 describes the edit; Section 7 lists avoidances.
- [ ] Section 9 Step 4 names/options match bracket tokens exactly.
- [ ] Section 14 has one valid mapping per variable, including type, applies, required defaults, and `when:` if Conditional.
- [ ] Engine imports the correct file and selected prompt; Validation Center reviewed and errors resolved.

### Assets
- [ ] Before is the unedited/original state; After is the approved final edit.
- [ ] Before/After filenames include exact role suffixes; thumbnail filename has a recognized thumbnail suffix.
- [ ] Image Studio shows the correct pair (BEFORE then AFTER) and thumbnail preview.
- [ ] Thumbnail is a separate 1200×630 composition based on both references; alt text is available.

### Blogger publication
- [ ] Blogger title = Section 1; visible body = Full Body (Sections 6 + 7 + 9).
- [ ] Before/After and thumbnail assets are inserted/selected as intended; correct alt text is set.
- [ ] Labels/category, custom permalink, and search description are set from Publisher fields.
- [ ] Publisher-generated contract is in post HTML, intact and hidden; Section 3 and Section 14 are not visible.
- [ ] Draft preview reviewed; post published/scheduled; live post, homepage card, and category card checked.

---

## 10. Instructions for an AI agent using this document

Treat this guide and the repository's current Template, Engine, and Blogger Theme files as the project context. Before acting, identify which prompt, category, library version, and post stage the user means. Prefer current source files over assumptions; mention when a step requires an external image tool or Blogger access. Never claim an image was generated, uploaded, a post was published, or a live card was verified unless that action was actually performed. Do not fabricate missing prompt content, compatibility claims, alt text, labels, defaults, image URLs, or Blogger settings. Preserve legacy imports and the separation between public post content and private Section 14 metadata. When asked to change code, make the narrowest validated change and keep the Engine, template, and theme contract aligned.
