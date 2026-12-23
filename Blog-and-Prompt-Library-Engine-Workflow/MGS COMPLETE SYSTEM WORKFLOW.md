# MGS COMPLETE SYSTEM WORKFLOW
## Motion Graphics Studio + Prompt Library Engine v2.5.6

**Document ID:** MGS-MASTER-SYSTEM-WORKFLOW-001  
**Version:** 1.0.0  
**Engine:** Prompt Library Engine v2.5.6  
**Website:** https://motiongraphicsstudio.blogspot.com/  
**Platform:** Google Blogger  
**Theme:** Blogger XML  
**Universal Card:** v2.1  
**Documentation Purpose:** Complete AI Agent Knowledge & Operational Reference

---

# PART 1 — SYSTEM IDENTITY

## 1.1 What is Motion Graphics Studio?

Motion Graphics Studio (MGS) is an AI-powered creative resource and prompt publishing platform.

Website:
https://motiongraphicsstudio.blogspot.com/

Its primary purpose is to provide users with ready-to-use AI prompts and creative resources for:

- Professional photo editing
- AI-powered image editing
- AI image generation
- AI video generation
- Motion graphics
- Background creation and replacement
- Text effects
- Invitation designs
- Video effects

The website is built on Google Blogger and uses a customized XML theme.

It is not just a regular blog. It combines:

1. Content publishing.
2. AI prompt libraries.
3. Universal Card presentation.
4. Prompt copying and customization.
5. Image previews.
6. Prompt collections.
7. Search and discovery.
8. SEO and taxonomy management.

## 1.2 System Components

The MGS ecosystem contains the following major components:

| Component | Purpose |
|---|---|
| Google Blogger | Website and content hosting |
| Blogger XML Theme | Website design and functionality |
| Universal Card v2.1 | Prompt card interface |
| Prompt Library Engine v2.5.6 | Prompt creation, parsing, validation and export |
| Prompt Template | Standardized prompt structure |
| Master Knowledge Base | Categories, labels and taxonomy |
| GitHub | Source code, versions and backups |
| AI Agents | Content creation, analysis, testing and maintenance |

## 1.3 Important Architecture Principle

The Blog and Engine are connected systems, but they are not the same application.

The Engine prepares and validates prompt content.

The Blogger website publishes and presents the content.

The Universal Card reads and displays published prompt content.

The Copy Resolver controls whether prompt text can be copied safely.

The workflow is:

Idea → Prompt Creation → Engine → Validation → Export → Blogger → Universal Card → User Interaction.

---

# PART 2 — BLOG STRUCTURE

## 2.1 Website Design

The website follows a premium dark/glass visual design.

Primary design colors:

- Cyan: #00eaff
- Secondary Cyan: #00c7de
- Black: #000000
- Dark Background: #080808
- Card Background: #161616

Website identity:

**Motion Graphics Studio**

Tagline:

Create Stunning Motion Graphics & AI Assets Instantly.

The website should maintain a professional, responsive, modern interface.

Do not introduce unrelated visual redesigns during functional updates.

## 2.2 Main Navigation

The website provides navigation to:

- Home
- Search
- Tools
- Saved / My Collection
- Prompt categories
- Individual prompt posts
- Information pages

The homepage is the main entry point for discovering prompt libraries.

## 2.3 Current Main Categories

The current intended active taxonomy contains seven main categories.

| Category | Blogger Main Label | Purpose |
|---|---|---|
| Photo Editing | Photo | Photo editing prompts |
| AI Prompt | AI | AI platform prompts |
| Motion Graphics | Motion | Motion design |
| Invitation | Invitation | Invitation designs |
| Video FX | Video | Video effects |
| Background | Background | Background creation |
| Text Effect | Text | Typography effects |

**Important:** PNG Assets has been removed from the currently required main-category navigation and is not to be reintroduced without owner approval.

Older knowledge-base documents may still contain PNG Assets as an eighth category. Such information is historical and must not override the current owner-approved taxonomy.

## 2.4 Photo Editing Subcategories

- Photo Retouch
- Photo Cleaning
- Color Grading
- Wedding Edit
- HD Enhance
- Background Change

## 2.5 AI Prompt Subcategories

- ChatGPT Prompt
- Midjourney Prompt
- Video Prompt
- Thumbnail Prompt

Other categories must use their existing approved subcategory mappings in the current Master Knowledge Base.

AI agents must not invent new subcategories.

## 2.6 Blogger URL Structure

Main label:

`/search/label/Photo`

Subcategory:

`/search/label/Photo%20Retouch`

Individual post:

`/YYYY/MM/post-slug.html`

Static page:

`/p/page-slug.html`

Rules:

- Preserve existing permalink slugs.
- Do not rename existing labels without approval.
- Reuse existing labels.
- Avoid duplicate labels.
- Preserve internal links and SEO.

---

# PART 3 — BLOG POST STRUCTURE

## 3.1 Purpose of an Individual Post

Each post represents a particular AI prompt or creative technique.

The post should help a user understand:

1. What the prompt does.
2. Which problem it solves.
3. Which AI tool can be used.
4. How to use the prompt.
5. What result to expect.

## 3.2 Standard Universal Card Content

A standard prompt post can contain:

1. Prompt Title
2. Before Image
3. After Image
4. Main Prompt
5. Negative Prompt
6. How To Use This Prompt
7. AI Tool Information
8. Tips
9. Warning
10. Relevant labels and SEO metadata

The exact public structure must follow the approved Universal Card and post template.

## 3.3 Before and After Images

Before Image:
Shows the original or unedited image.

After Image:
Shows the intended edited result.

Image requirements:

- Appropriate image quality.
- Correct Before/After assignment.
- Descriptive ALT text.
- Consistent image proportions.
- No incorrect or unrelated images.

The Engine's internal Before Image Prompt is not automatically public content.

---

# PART 4 — UNIVERSAL CARD v2.1

## 4.1 Purpose

Universal Card is the main prompt presentation interface on the Blog.

It converts Blogger post content into a structured, interactive prompt card.

## 4.2 Main Card Features

The card system includes the following functional areas:

- Category badge
- AI Tool badge
- Before/After image presentation
- Multiple-image slideshow
- Prompt preview
- Prompt information
- Difficulty and status indicators
- Related prompts
- Copy controls
- Save and Collection functionality
- Share functionality
- Search and filtering

## 4.3 Image Display Rules

Two images:

Display a Before/After comparison slider.

Three or more images:

Display a slideshow/carousel.

The card must not display incorrectly assigned images.

## 4.4 Prompt Preview

The card displays a shortened prompt preview.

The complete prompt remains available through the relevant interaction.

## 4.5 Copy Controls

The card supports prompt copying through its copy interface.

Relevant actions include:

- Copy Prompt
- Copy Negative Prompt
- Copy All Prompt
- Customize Prompt

All copy actions that use variable defaults must follow the approved validation and resolver contract.

## 4.6 Customize Prompt Interface

The Customize Prompt interface allows users to:

- View prompt variables.
- View variable options.
- Change variable values.
- Fill recommended defaults.
- Preview the customized prompt.
- Reset changes.
- Copy customized Main Prompt.
- Copy customized Negative Prompt.
- Copy all applicable prompt content.

No unresolved required placeholder may silently disappear during copying.

## 4.7 My Collection

My Collection is the website's built-in saved-prompt experience.

It allows users to organize and revisit useful prompts.

It replaces the previously planned standalone Save Prompt System.

Do not introduce a competing save system without approval.

---

# PART 5 — PROMPT LIBRARY ENGINE v2.5.6

## 5.1 Engine Identity

Prompt Library Engine is the content creation and prompt management application for MGS.

Its purpose is to standardize prompt creation, process Markdown libraries, validate prompt structure, prepare Blogger publishing content and support prompt customization.

The Engine must maintain compatibility with the Blog's approved content structure.

## 5.2 Core Engine Workflow

The principal workflow is:

1. Prepare prompt content.
2. Import Markdown.
3. Parse prompt blocks.
4. Extract prompt sections.
5. Identify variables.
6. Validate structure.
7. Validate variable mappings and defaults.
8. Preview original and customized output.
9. Generate copy payloads.
10. Prepare Blogger publishing fields.
11. Export the required content.
12. Test the exported content.

## 5.3 Markdown Import

The Engine accepts Markdown prompt libraries.

The import workflow should:

- Read the uploaded Markdown file.
- Normalize line endings.
- Remove BOM when present.
- Identify prompt blocks.
- Detect section headings.
- Extract prompt content.
- Preserve unknown content for appropriate review.
- Report parsing problems.

CRLF and LF files must be handled consistently.

The Engine must not silently discard content that it cannot parse.

## 5.4 Prompt Parsing

The parser identifies the sections of each prompt.

It separates structured content from raw content and extracts variable declarations.

The parser must distinguish:

- Known sections.
- Unknown sections.
- Missing sections.
- Duplicate sections.
- Malformed content.
- Legacy template formats.

## 5.5 Validation

Validation must check:

- Required prompt sections.
- Prompt completeness.
- Variable declarations.
- Variable occurrences.
- Missing mappings.
- Duplicate variables.
- Invalid defaults.
- Unresolved placeholders.
- Negative Prompt compatibility.
- Export readiness.

Validation errors must be actionable.

The Engine must never report a successful copy or export when required data is missing.

---

# PART 6 — PROMPT TEMPLATE AND VARIABLE SYSTEM

## 6.1 Template Versions

Historical Engine versions used 13-section prompt structures.

The v2.5.6 project introduces a newer 14-section defaults contract associated with Template v5.2.

Important version distinction:

- Legacy 9-section libraries: Historical format.
- Template v5.0: 13-section format.
- Template v5.1: Previously embedded Engine template.
- Template v5.2: Target 14-section defaults contract.

The built-in and external templates must be kept synchronized.

An AI agent must not assume all these versions are identical.

## 6.2 Step 4 — Variable Declaration

Step 4 identifies variables that can be customized.

Example:

`[BACKGROUND TYPE]`

`[BLUR INTENSITY]`

`[LIGHTING STYLE]`

For each variable, the Engine should identify:

- Variable name.
- Exact placeholder token.
- Available options.
- Variable type.
- Occurrences in relevant prompt sections.

Step 4 declares the variable and its options.

It does not independently authorize arbitrary default values.

## 6.3 Section 14 — Default Mapping

Section 14 provides the structured defaults required by the newer contract.

It connects declared variables with their approved default values.

The intended default contexts include:

| Default | Purpose |
|---|---|
| BEFORE_DEFAULT | Before Image Prompt context |
| AFTER_DEFAULT | After Image / editing context |
| COPY_DEFAULT | Direct public Copy Prompt context |

The actual applicability of each context must follow the approved schema.

A variable that does not apply to a particular context must be explicitly treated as not applicable where the contract allows it.

An empty required default is not equivalent to not applicable.

## 6.4 Step 4 and Section 14 Relationship

This relationship is critical.

Step 4 declares variables.

Section 14 supplies the structured default mappings.

Both must be cross-validated.

Rules:

1. Every declared variable must have its required mapping.
2. Every mapping must refer to a declared variable.
3. Duplicate variable identifiers must be rejected.
4. Exact placeholder spelling must be preserved.
5. Invalid context mappings must be rejected.
6. Required defaults cannot be empty.
7. Unresolved tokens must be reported.
8. Negative Prompt occurrences must be considered.

The Engine must not create mappings from assumptions.

---

# PART 7 — ENGINE DEFAULT RESOLUTION SYSTEM

## 7.1 Why Defaults Are Necessary

A prompt may contain placeholders.

Example:

"Apply [BLUR INTENSITY] while preserving natural facial details."

A user needs a valid value for that placeholder before the final prompt can be copied.

Defaults make it possible to provide recommended values without requiring every user to configure every variable manually.

## 7.2 Original Defaults

Original defaults are the author-approved values from the prompt template.

They must remain immutable during customization.

## 7.3 Working Values

Working values represent the values currently displayed in the Customize Prompt interface.

They may change during user interaction.

## 7.4 Manual Overrides

Manual overrides represent values explicitly entered or selected by the user.

They must be stored separately from original defaults.

## 7.5 Quick Fill / Fill All Defaults

Quick Fill is intended to populate all applicable variables with their approved recommended defaults.

It must not select the first Step 4 option simply because it is first.

The selected value must come from the appropriate validated default mapping.

## 7.6 Preview

Customize Preview should show the actual prompt produced by the currently selected values.

It should update when the user changes variables.

Preview and Copy must use consistent resolution logic.

## 7.7 Reset

Reset must:

- Clear manual overrides.
- Restore original defaults.
- Restore the appropriate working values.
- Preserve original mappings.

Reset must never destroy author-provided defaults.

---

# PART 8 — SHARED PROMPT RESOLVER

## 8.1 Purpose

The Shared Resolver is the central validation and text-resolution mechanism.

Its purpose is to ensure that every prompt copy action uses the same rules.

## 8.2 Resolver Responsibilities

The resolver must:

1. Identify the prompt.
2. Identify the requested copy action.
3. Identify the applicable context.
4. Load approved defaults.
5. Apply permitted working values.
6. Apply permitted manual overrides.
7. Validate mappings.
8. Detect unresolved placeholders.
9. Return either READY or BLOCKED.

## 8.3 Copy Actions

| Action | Expected Behavior |
|---|---|
| Direct Copy | Use COPY_DEFAULT |
| Customize Copy | Use validated working values and permitted overrides |
| Negative Copy | Resolve applicable Negative Prompt variables |
| Copy All | Resolve all required sections before copying |
| Hero Copy | Use the same resolver rules |
| Other card copy controls | Use the same resolver rules |

## 8.4 Resolution Priority

For customized copying, the intended priority is:

1. Explicit user manual override.
2. Current valid working value.
3. Context-specific author default.
4. BLOCK if a required value is missing.

For public direct-copy controls, use COPY_DEFAULT.

Do not use a browser's previous customization as a replacement for an author's approved direct-copy default.

## 8.5 Fail-Closed Rules

The resolver must BLOCK when:

- Required default is missing.
- Mapping is invalid.
- Prompt identity does not match metadata.
- Required variable is unresolved.
- Placeholder remains after resolution.
- Metadata is malformed.

It must not strip unresolved tokens to create an apparently valid prompt.

It must not silently allow Copy Anyway for required unresolved data.

## 8.6 Clipboard Success

A successful copy notification must only appear after the clipboard operation succeeds.

If clipboard writing fails:

- Display an error.
- Do not report successful copying.
- Do not increment successful-copy counters.

---

# PART 9 — ENGINE EXPORT AND PUBLISHER

## 9.1 Export Purpose

The Engine prepares prompt content and publishing information for Blogger.

It must preserve the distinction between internal data and public content.

## 9.2 Known Publishing Fields

| Blogger Field | Prompt Source |
|---|---|
| Post Title | Section 1 |
| Thumbnail ALT | Section 4 |
| Before ALT | Section 5 |
| After ALT | Section 5 |
| Public Post Body | Sections 6, 7 and 9 |
| Labels | Section 11 |
| Permalink | Section 12 |
| Search Description | Section 13 |

The exact mapping must be checked against the active template version.

## 9.3 Full Body Rule

The documented Full Body payload uses:

- Section 6: Main Prompt
- Section 7: Negative Prompt
- Section 9: How To Use

Section 3 Before Image Prompt is excluded from the public Full Body.

Do not expose private Engine-only content accidentally.

## 9.4 Publisher Fields

The publishing preparation workflow supports:

- Title
- ALT text
- Labels
- Permalink
- Search Description
- Public Body

Where supported, manual field overrides must be reviewed before export.

## 9.5 Blogger Publishing Method

The documented Publisher workflow is clipboard-based field preparation for Blogger Compose View.

It must not be described as automatic Blogger API publishing unless a separate working API integration has been implemented and verified.

Normal workflow:

1. Generate publishing fields.
2. Review each field.
3. Copy required values.
4. Open Blogger Dashboard.
5. Create or edit a post.
6. Paste the content into the corresponding fields.
7. Preview.
8. Publish manually.
9. Verify the live page.

---

# PART 10 — BLOGGER METADATA AND UNIVERSAL CARD INTEGRATION

## 10.1 Public and Private Data

The Blog needs to distinguish between:

**Public Content**

- Main Prompt
- Negative Prompt
- How To Use
- Public images
- Public post metadata

**Private Engine Metadata**

- Prompt identity
- Variable identifiers
- Default mappings
- Context applicability
- Schema version
- Template version
- Integrity information

Private metadata must not accidentally appear as visible post content.

## 10.2 Blogger Ingestion

The intended data flow is:

Blogger Post
→ Universal Card Initialization
→ Public Content Extraction
→ Private Metadata Extraction
→ Metadata Validation
→ Normalized Prompt Object
→ Shared Resolver
→ Copy Validation
→ Clipboard

## 10.3 Metadata Validation

The integration must verify:

- Correct schema version.
- Correct template version.
- Correct prompt identity.
- Valid variable mappings.
- Valid default contexts.
- Correct token associations.

If metadata is malformed, copying must be blocked with a useful error.

## 10.4 Legacy Posts

Older posts may not contain Section 14 metadata.

The Engine must distinguish legacy posts from new-format posts.

Legacy content must not receive fabricated defaults.

Migration must follow:

1. Import legacy prompt.
2. Detect existing variables.
3. Identify missing mappings.
4. Obtain approved author mappings.
5. Validate mappings.
6. Preview migration.
7. Obtain approval.
8. Export updated metadata.
9. Test the Blogger integration.

If mappings are unavailable, leave the migration blocked.

**Important:** The current legacy migration workflow must not automatically invent mappings for missing defaults.

---

# PART 11 — ENGINE TESTING AND QUALITY ASSURANCE

## 11.1 Parser Testing

Test:

- Markdown import.
- BOM handling.
- CRLF and LF.
- Prompt block identification.
- Section identification.
- Legacy format recognition.
- Duplicate sections.
- Missing sections.
- Malformed content.

## 11.2 Variable Testing

Test:

- Step 4 extraction.
- Section 14 extraction.
- Cross-validation.
- Default applicability.
- Duplicate variables.
- Missing defaults.
- Negative Prompt variables.
- Unresolved tokens.

## 11.3 Customize Testing

Test:

- Opening Customize Prompt.
- Switching between different prompts.
- Variable selection.
- Manual typing.
- Fill All Defaults.
- Live Preview.
- Reset.
- Main Copy.
- Negative Copy.
- Copy All.

## 11.4 Export Testing

Test:

- Blogger field mapping.
- Labels.
- Permalink.
- Search Description.
- Full Body.
- Public/private content separation.
- Metadata validity.
- HTML output.
- XML compatibility.

## 11.5 Regression Testing

Every change must be tested against previously working features.

Test at least:

- Single prompt.
- Multiple prompts.
- 50-prompt libraries.
- Legacy prompt libraries.
- Current template libraries.
- New 14-section template libraries.
- Negative Prompt.
- Manual overrides.
- Quick Fill.
- Copy controls.
- Export.

---

# PART 12 — COMPLETE END-TO-END WORKFLOW

## 12.1 New Prompt Library Creation

STEP 1 — Select the required Blog category.

STEP 2 — Identify the exact subcategory.

STEP 3 — Check the Master Knowledge Base.

STEP 4 — Check existing labels.

STEP 5 — Define the prompt topic.

STEP 6 — Prepare the prompt library using the approved template.

STEP 7 — Define prompt variables.

STEP 8 — Prepare the corresponding Section 14 mappings.

STEP 9 — Import the Markdown file into Engine v2.5.6.

STEP 10 — Parse the prompt library.

STEP 11 — Review parser output.

STEP 12 — Run validation.

STEP 13 — Correct validation errors.

STEP 14 — Test default resolution.

STEP 15 — Test Customize Preview.

STEP 16 — Test Quick Fill.

STEP 17 — Test Reset and Manual Overrides.

STEP 18 — Test Main, Negative and Copy All.

STEP 19 — Review publishing fields.

STEP 20 — Generate the Blogger output.

STEP 21 — Export the required content.

STEP 22 — Prepare images.

STEP 23 — Publish using Blogger Compose View.

STEP 24 — Verify the live post.

STEP 25 — Test Universal Card.

STEP 26 — Test copy and customization on the live website.

STEP 27 — Record the final test results.

## 12.2 Existing Prompt Library Update

1. Obtain the existing Markdown source.
2. Identify the current template version.
3. Import the existing library.
4. Review all prompts.
5. Identify content changes.
6. Preserve valid existing data.
7. Apply approved updates.
8. Run complete validation.
9. Compare original and updated outputs.
10. Export only after successful checks.

Do not overwrite unrelated prompt content.

## 12.3 Existing Blogger Post Migration

1. Identify the existing post.
2. Retrieve its public content.
3. Identify its prompt variables.
4. Detect whether Section 14 metadata exists.
5. Validate the metadata.
6. Identify missing mappings.
7. Obtain author-approved mappings.
8. Validate the migration.
9. Preview the output.
10. Obtain approval.
11. Prepare the updated Blogger metadata.
12. Test the live integration.

Missing required mappings must result in BLOCKED status.

---

# PART 13 — CURRENT v2.5.6 PROJECT STATUS

## 13.1 Project Repository

Repository:

https://github.com/drm442001/MGS-Intelligent-Prompt-System

Working branch:

`arena/4284fac7-mgs-intelligent-prompt-system`

Initial v2.5.6 deliverables commit:

`8a9dfef2b9b69cf1b1241794589f5de9b5e0a65f`

Subsequent documented fixes commit:

`94ae2d8d133ac0e34566bbf3362d1f0b8f4e72a1`

## 13.2 Confirmed v2.5.6 Improvements

Project records identify:

- Section 14 metadata bridge.
- Strict default mapping validation.
- Shared resolver architecture.
- Quick Fill/default handling fixes.
- Customize Preview/reset fixes.
- Hero Copy integration work.
- Removal of first-option fallback.
- Automated test coverage.

The documented automated test groups passed:

- 21 tests.
- 23 tests.
- 10 tests.

These results establish automated test progress, not complete live Blogger certification.

## 13.3 Known Remaining Concerns

A previously identified issue exists in:

`openCustomizePromptPopup()`

The function initializes defaults before assigning `window.cpActiveState`.

This may cause a second prompt to resolve using the previous prompt's Section 14 defaults.

This requires a dedicated regression test.

## 13.4 Live Blogger Verification

Live Blogger verification remains a separate acceptance requirement.

Known legacy-post concerns include:

- Missing Section 14 mappings.
- Direct Copy blocked for missing required defaults.
- Quick Fill behavior.
- Variable selection.
- Manual typing.
- Customize Preview.
- Correct active-prompt state.

Do not report these as fully fixed until tested on the live Blogger website.

---

# PART 14 — AI AGENT OPERATING RULES

Every AI model or agent working on MGS must follow these instructions.

## 14.1 Understand Before Changing

Before making any change:

1. Understand the relevant system component.
2. Identify its current version.
3. Read the relevant source files.
4. Understand dependencies.
5. Identify existing behavior.
6. Prepare an impact analysis.
7. Propose a safe implementation plan.

Do not begin by rewriting the entire application.

## 14.2 No Guessing

Never invent:

- Blog categories.
- Subcategories.
- Labels.
- Prompt defaults.
- Variable mappings.
- Template structures.
- Blogger metadata.
- Existing functionality.
- Test results.

When authoritative information is missing, report it and request clarification.

## 14.3 Preserve Existing Functionality

Every update must preserve unrelated working functionality.

Do not:

- Remove working buttons.
- Change unrelated CSS.
- Introduce duplicate functions.
- Create competing copy systems.
- Break Blogger XML.
- Change post URLs without approval.
- Remove existing labels without approval.

## 14.4 Code Standards

All production changes must follow:

- Production-ready HTML.
- CSS and JavaScript.
- Blogger XML compatibility.
- Correct escaping of XML-sensitive characters.
- Responsive behavior.
- Error handling.
- Regression testing.
- No fake or demonstration functionality.

## 14.5 Phased Implementation

For major work:

Phase 1 — Audit.

Phase 2 — Architecture.

Phase 3 — Implementation.

Phase 4 — Unit Testing.

Phase 5 — Integration Testing.

Phase 6 — Regression Testing.

Phase 7 — Live Verification.

Phase 8 — Documentation and Release.

Do not skip phases.

## 14.6 Reporting Format

Every agent task must report:

1. Objective.
2. Files inspected.
3. Existing behavior.
4. Root cause.
5. Changes made.
6. Files changed.
7. Tests performed.
8. Test results.
9. Remaining issues.
10. Commit ID.
11. Backup information.
12. Next recommended action.

Never claim success without evidence.

---

# PART 15 — SOURCE OF TRUTH AND VERSION MANAGEMENT

## 15.1 Authority Order

When different documents or code files disagree, use this authority order:

1. Latest explicit owner-approved instruction.
2. Latest approved system architecture and data contract.
3. Latest verified source code.
4. Current approved Master Knowledge Base.
5. Current approved template.
6. Older documentation.
7. AI assumptions.

Older documentation must not override newer decisions.

## 15.2 Version Control

Every important component must have:

- Component name.
- Version number.
- Source location.
- Current status.
- Backup.
- Change history.
- Compatibility requirements.

## 15.3 Before Updating

Always:

1. Identify the current source.
2. Create a backup.
3. Compare the proposed changes.
4. Implement the smallest safe change.
5. Test the changes.
6. Update documentation.
7. Record the commit.

---

# PART 16 — ACCEPTANCE CHECKLIST

A complete MGS workflow is considered operational only when the relevant checks pass.

## Blog

- [ ] Homepage loads correctly.
- [ ] Main categories work.
- [ ] Subcategory navigation works.
- [ ] Search works.
- [ ] Individual posts load.
- [ ] Images display correctly.
- [ ] ALT text is correct.
- [ ] SEO metadata is present.
- [ ] Permalinks are correct.

## Universal Card

- [ ] Cards render correctly.
- [ ] Before/After slider works.
- [ ] Multi-image slideshow works.
- [ ] Prompt preview works.
- [ ] Copy controls work.
- [ ] Customize Prompt opens.
- [ ] My Collection works.
- [ ] Related prompts work.
- [ ] Responsive layout works.

## Prompt Library Engine

- [ ] Markdown import works.
- [ ] Parser works.
- [ ] Legacy formats are identified.
- [ ] New template sections parse correctly.
- [ ] Step 4 variables are extracted.
- [ ] Section 14 is validated.
- [ ] Default resolution works.
- [ ] Quick Fill works.
- [ ] Manual overrides work.
- [ ] Preview works.
- [ ] Reset works.
- [ ] Negative Prompt resolution works.
- [ ] Copy Main works.
- [ ] Copy Negative works.
- [ ] Copy All works.
- [ ] Export works.
- [ ] Blogger publishing preparation works.

## Integration

- [ ] Blogger metadata is valid.
- [ ] Public/private separation is correct.
- [ ] Universal Card reads metadata correctly.
- [ ] Shared Resolver is used by copy actions.
- [ ] Missing mappings block copying.
- [ ] Clipboard success is verified.
- [ ] Live Blogger testing passes.

---

# PART 17 — GLOSSARY

| Term | Meaning |
|---|---|
| MGS | Motion Graphics Studio |
| Engine | Prompt Library Engine |
| Universal Card | Blogger prompt presentation component |
| Markdown | Structured text format |
| Parser | Extracts structured prompt information |
| Step 4 | Variable declaration and options |
| Section 14 | Structured defaults mapping |
| COPY_DEFAULT | Direct-copy default |
| BEFORE_DEFAULT | Before-context default |
| AFTER_DEFAULT | After-context default |
| Quick Fill | Loads recommended defaults |
| Working Values | Current customization values |
| Manual Override | User-entered replacement value |
| Resolver | Validates and resolves prompt content |
| Legacy Migration | Updating older prompt formats |
| Publisher | Blogger field preparation workflow |
| Fail-Closed | Blocks an operation when required validation fails |
| Regression Test | Checks that existing features still work |

---

# PART 18 — MASTER INSTRUCTION FOR ANY AI AGENT

You are now working with the Motion Graphics Studio (MGS) ecosystem.

Your task is to understand and respect the complete relationship between:

1. Motion Graphics Studio Blogger website.
2. Blogger XML Theme.
3. Universal Card v2.1.
4. Prompt Library Engine v2.5.6.
5. Prompt Template and Section 14 defaults.
6. Shared Prompt Resolver.
7. Master Knowledge Base.
8. GitHub source and version management.

Before executing any task:

- Read this complete document.
- Identify the component involved.
- Verify the actual current source version.
- Follow the owner-approved taxonomy.
- Preserve existing functionality.
- Use validated defaults only.
- Never fabricate missing mappings.
- Never bypass the Shared Resolver.
- Never report unverified functionality as complete.

For implementation tasks, use phased development and regression testing.

For content tasks, follow the approved prompt template and taxonomy.

For Blogger tasks, preserve XML compatibility and Universal Card functionality.

For migration tasks, use strict validation and explicit approval.

If any conflict or missing information exists, explain the conflict and request the necessary authoritative information instead of guessing.

**The objective is to maintain one consistent, reliable, scalable and production-ready MGS ecosystem across all AI models and agents.**

---

# END OF MASTER DOCUMENT

Document ID: MGS-MASTER-SYSTEM-WORKFLOW-001  
Version: 1.0.0  
System Reference: Prompt Library Engine v2.5.6  
Website: https://motiongraphicsstudio.blogspot.com/