# MGS MASTER SYSTEM DOCUMENTATION v2.0.0
## COMPLETE AI AGENT OPERATING MANUAL
### Motion Graphics Studio + Prompt Library Engine v2.5.6

**Document ID:** MGS-MSD-002  
**Document Version:** 2.0.0  
**System:** Motion Graphics Studio  
**Engine:** Prompt Library Engine v2.5.6  
**Template:** Universal Prompt Template v5.2  
**Universal Card:** v2.1  
**Platform:** Google Blogger  
**Documentation Type:** Master Architecture + Functional Reference + Operational Workflow  
**Audience:** AI Models, Autonomous Agents, Developers, QA Engineers, Content Authors and System Administrators.

---

# DOCUMENT CONTROL

## D1. Purpose

This document is the central knowledge source for the complete MGS ecosystem.

Any AI model or software agent receiving this document must understand:

1. What Motion Graphics Studio is.
2. How the Blogger website is structured.
3. How categories and labels work.
4. How individual prompt posts are structured.
5. How Universal Card works.
6. How Prompt Library Engine v2.5.6 works.
7. How prompt libraries are created and imported.
8. How the parser and validator operate.
9. How variables and defaults are managed.
10. How customized prompts are generated.
11. How Image Studio works.
12. How thumbnail generation and filenames work.
13. How Blog Publisher prepares Blogger content.
14. How SEO and labels are managed.
15. How the Engine and Blogger exchange information.
16. How testing and regression are performed.
17. How an AI agent must safely maintain the system.

## D2. Documentation Authority

Use the following authority hierarchy:

1. Latest explicit owner-approved instruction.
2. Latest approved architecture and data contract.
3. Latest verified production source code.
4. Latest approved template and Master Knowledge Base.
5. Latest technical audit.
6. Older operator manuals.
7. AI-generated assumptions.

If two documents disagree, do not combine them blindly.

Report the conflict and follow the higher-authority source.

## D3. Status Definitions

Every important feature must be classified:

| Status | Meaning |
|---|---|
| CONFIRMED | Verified in an authoritative source or test |
| IMPLEMENTED | Present in code; runtime status may differ |
| TEST-PASS | Passed the specified test |
| TARGET | Required architecture or intended behavior |
| PENDING | Implementation or verification incomplete |
| BLOCKED | Cannot proceed because required data is missing |
| LEGACY | Older implementation retained for compatibility |
| DEPRECATED | Must not be used for new work |

A source-level implementation is not automatically proof of successful live functionality.

---

# PART 1 — SYSTEM OVERVIEW

## 1.1 What is MGS?

Motion Graphics Studio is an AI-powered creative resource and prompt publishing platform.

Website:

https://motiongraphicsstudio.blogspot.com/

MGS helps users discover and use structured AI prompts for image editing, image generation, video creation, motion graphics, text effects, backgrounds and invitation designs.

The platform combines:

- A public Blogger website.
- A customized Blogger XML theme.
- Universal Card v2.1.
- Prompt Library Engine v2.5.6.
- Universal Prompt Template v5.2.
- Structured Markdown libraries.
- AI-assisted content creation.
- Image and thumbnail preparation.
- SEO and publishing workflows.
- GitHub source management.

## 1.2 Main System Architecture

```text
                 MGS ECOSYSTEM
                       |
          +------------+------------+
          |                         |
     PUBLIC BLOG                AUTHORING SYSTEM
          |                         |
     Blogger XML              Prompt Library Engine
          |                         |
     Universal Card            Markdown Import
          |                         |
     Prompt Display             Parser
          |                         |
     Customize Prompt           Validation
          |                         |
     Shared Resolver            Defaults Manager
          |                         |
     Clipboard                  Image Studio
          |                         |
     My Collection              Thumbnail Studio
                                    |
                               Blog Publisher
                                    |
                               Blogger Compose
                                    |
                               Live Blog Post
```

## 1.3 Separation of Responsibilities

| Component | Responsibility |
|---|---|
| Blogger | Public hosting and publishing |
| XML Theme | Layout, navigation, styling and website behavior |
| Universal Card | Displaying and interacting with prompt posts |
| Prompt Library Engine | Prompt authoring and processing |
| Template v5.2 | Standardized prompt data structure |
| Parser | Extracting prompt information |
| Validator | Checking data correctness |
| Defaults Manager | Managing recommended variable values |
| Shared Resolver | Preparing safe, resolved copy text |
| Image Studio | Preparing prompt-related image content |
| Thumbnail Studio | Preparing thumbnail prompt and filenames |
| Blog Publisher | Preparing Blogger publishing fields |
| GitHub | Version control and source backups |

## 1.4 Core Design Principle

There must be one consistent data contract between the Template, Engine and Blogger.

The Engine must not produce a format that the Blogger card cannot understand.

The Blogger card must not independently invent prompt defaults.

The copy interface must not bypass the Shared Resolver.

---

# PART 2 — WEBSITE ARCHITECTURE

## 2.1 Website Identity

**Brand:** Motion Graphics Studio

**Tagline:**

Premium Motion Graphics Hub

Create Stunning Motion Graphics & AI Assets Instantly.

## 2.2 Visual Design System

The approved visual direction is dark, premium and glass-inspired.

| Element | Value |
|---|---|
| Main Accent | #00eaff |
| Secondary Accent | #00c7de |
| Main Background | #000000 |
| Secondary Background | #080808 |
| Card Background | #161616 |
| Logo Asset | MGSLow.webp |
| Hero Asset | MGStudio_Hero.webp |

Design requirements:

- Responsive desktop and mobile layouts.
- Clear typography.
- Premium dark appearance.
- Consistent cyan accents.
- Readable prompt content.
- Accessible buttons and controls.
- No accidental horizontal overflow.
- No unnecessary internal scrolling within prompt content.

Do not redesign unrelated website areas when implementing a functional patch.

## 2.3 Homepage

The homepage is the primary content-discovery interface.

It should support:

- Brand presentation.
- Main navigation.
- Search.
- Category discovery.
- Latest prompt content.
- Featured content.
- Prompt cards.
- Relevant website pages.

Historical homepage statistics include:

- 500+ Assets.
- Daily Updates.
- 100% Free Tools.

These are presentation claims, not automatically live database counts. Update them only when the owner approves and the values are accurate.

## 2.4 Main Categories

The currently approved active main-category structure is:

| Category | Purpose |
|---|---|
| Photo Editing | Editing and improving photographs |
| AI Prompt | Prompts for different AI platforms |
| Motion Graphics | Motion design and animation |
| Background | Background creation and editing |
| Text Effect | Typography and text styling |
| Invitation | Invitation design |
| Video FX | Video effects and treatments |

PNG Assets is not an active required category. Do not restore it without approval.

## 2.5 Subcategories

### Photo Editing

- Retouch
- Cleaning
- Color Grading
- Wedding Edit
- HD Enhance
- Background Change

### AI Prompt

- ChatGPT Prompt
- Midjourney Prompt
- Video Prompt
- Thumbnail Prompt

Other categories must use the approved Master Knowledge Base taxonomy.

## 2.6 Label Structure

A prompt post can have:

- Main category label.
- Subcategory label.
- Additional approved classification labels.

The P1–P5 naming convention found in older Engine documentation must not automatically be assumed to be the same as the current Blogger label contract.

The Engine must validate the actual current label schema.

Rules:

1. Reuse existing labels.
2. Do not create spelling variants.
3. Preserve approved naming.
4. Avoid duplicate labels.
5. Do not invent categories.
6. Do not restore `/search/label/PNG`.
7. Preserve existing permalink URLs.

## 2.7 Important Website Pages

| Page | Purpose |
|---|---|
| `/p/blog-taxonomy.html` | Blog category and subcategory reference |
| `/p/master-ai-knowledge-base.html` | Master AI Knowledge Base |
| About | Website and owner information |
| Contact | Contact and Google Form |
| Terms | Usage and licensing conditions |

---

# PART 3 — BLOGGER POST ARCHITECTURE

## 3.1 Individual Post Purpose

Each individual post publishes a particular prompt or creative workflow.

A post should answer:

- What does this prompt do?
- What problem does it solve?
- What is the expected result?
- Which AI tools are compatible?
- How should it be used?
- What precautions are necessary?

## 3.2 Standard Post Content

The public post can include:

1. Title.
2. Introduction.
3. Before Image.
4. After Image.
5. Main Prompt.
6. Negative Prompt.
7. Compatible AI Tools.
8. How To Use.
9. Expected Output.
10. Tips and Variations.
11. Additional approved content.
12. SEO metadata.

The exact order and mapping must follow the active approved template.

## 3.3 Image Rules

Before Image:

The original image or starting condition.

After Image:

The intended edited or generated result.

Requirements:

- Correct image assignment.
- Consistent image quality.
- Appropriate image dimensions.
- Descriptive ALT text.
- No incorrect Before/After reversal.
- No unrelated source images.

## 3.4 Public and Private Content

Public content:

- Main Prompt.
- Negative Prompt.
- How To Use.
- Approved visible images.
- Public metadata.

Private or internal Engine content:

- Internal Before Image Prompt.
- Variable identifiers.
- Default mappings.
- Internal validation details.
- Structured resolver metadata.

Never inject internal-only content into the public Blogger body.

## 3.5 Public Post Full Body

The documented Publisher body contract uses:

```text
Section 6 — Main Prompt
Section 7 — Negative Prompt
Section 9 — How To Use
```

Section 3 — Before Image Prompt is excluded.

This exclusion is intentional and must be preserved unless the owner approves a change.

---

# PART 4 — UNIVERSAL CARD v2.1

## 4.1 Purpose

Universal Card converts Blogger prompt content into a standardized interactive interface.

It is the public presentation and interaction layer.

## 4.2 Card Responsibilities

- Read prompt content.
- Identify prompt sections.
- Display prompt information.
- Show Before/After images.
- Display AI tool information.
- Provide prompt previews.
- Provide copy actions.
- Open customization.
- Support My Collection.
- Support relevant interactions.

## 4.3 Image Presentation

| Image Count | Display |
|---|---|
| 2 images | Before/After slider |
| 3+ images | Slideshow |

The card must preserve the correct image roles.

## 4.4 Prompt Textbox

The prompt textbox contains structured prompt data.

The card initializes and parses the relevant content.

Known internal parsed properties include:

```javascript
_parsedPrompt
_parsedNegativePrompt
_parsedHasNegative
_parsedGuide
```

These are internal implementation properties, not public APIs unless separately documented.

## 4.5 Cached Metadata

The audited implementation includes:

```text
data-cp-variables
data-cp-main
data-cp-negative
```

These cached values must be distinguished from the newer v5.2 defaults contract.

The existence of Step 4 variables does not prove that Section 14 defaults are available.

## 4.6 Card Copy Menu

The principal actions are:

| Action | Function identified in audit |
|---|---|
| Copy Prompt | `copyPromptOnly(btn)` |
| Copy Negative | `copyNegativePrompt(btn)` |
| Copy All | `copyAllPrompt(btn)` |
| Open dropdown | `toggleCopyDropdown()` |

The audited legacy implementation read raw parsed prompt strings.

The target v2.5.6 integration requires all copy actions to use the Shared Resolver.

## 4.7 Customize Prompt Popup

Known function names:

```javascript
openCustomizePromptPopup()
cpParseStep4()
quickFillAllVars()
resetCustomizePrompt()
copyCustomizedPrompt()
```

Responsibilities:

- Identify the active prompt.
- Read its prompt text.
- Parse variables.
- Load approved defaults.
- Generate controls.
- Show live preview.
- Support manual customization.
- Reset to original defaults.
- Copy resolved output.

## 4.8 My Collection

My Collection is the approved built-in saved-prompt experience.

Do not create a competing Save Prompt System.

The collection must preserve the original prompt identity and must not silently convert a saved prompt into an unrelated prompt.

---

# PART 5 — ENGINE ARCHITECTURE

## 5.1 Engine Identity

Prompt Library Engine v2.5.6 is the main authoring and prompt-management application for MGS.

It converts structured prompt libraries into validated and publishable content.

## 5.2 Engine Functional Areas

The following functional areas form the Engine's documented operational scope.

| Area | Main Purpose |
|---|---|
| Prompt Library | Import, browse and manage prompt records |
| Parser | Convert Markdown into structured records |
| Validation | Detect missing and invalid data |
| Customization | Manage prompt variables |
| Defaults Manager | Manage approved default values |
| Preview | Preview generated prompt text |
| Image Studio | Prepare image-related content |
| Thumbnail Studio | Prepare thumbnail prompts and titles |
| Blog Publisher | Prepare Blogger publishing fields |
| Export | Generate output files and copy payloads |
| Reports | Show validation and processing results |

The exact visual grouping and tab names must be confirmed against the current v2.5.6 source before an agent changes the interface.

## 5.3 Engine Data Flow

```text
Markdown File
     |
     v
Input Normalization
     |
     v
Prompt Block Detection
     |
     v
Section Parser
     |
     v
Variable Extraction
     |
     v
Section 14 Validation
     |
     v
Normalized Prompt Object
     |
     v
Derivation / Payload Builder
     |
     +----------+------------+
     |          |            |
     v          v            v
  Library   Image Studio  Publisher
     |          |            |
     +----------+------------+
                |
                v
           Validation
                |
                v
              Export
```

## 5.4 Source and Generated Values

The Engine must distinguish between:

**SOURCE**

Value directly supplied by the imported Markdown.

**GENERATED**

Value derived by the Engine through an approved generation or fallback rule.

**MISSING**

Required value unavailable.

These statuses must remain visible in relevant review interfaces.

Do not silently mix original author data with generated fallback values.

---

# PART 6 — MARKDOWN IMPORT AND PARSER

## 6.1 Import Purpose

Markdown is the primary structured prompt-library input format.

The import process must preserve the original prompt content.

## 6.2 Input Handling

The parser must support:

- Markdown files.
- Multiple prompt blocks.
- BOM normalization.
- CRLF line endings.
- LF line endings.
- Recognized section headings.
- Unknown headings.
- Legacy formats.
- Current template formats.

## 6.3 Parser Function Map

The earlier technical source audit identified these function names:

| Function | Responsibility |
|---|---|
| `parseMarkdown()` | Normalize and process complete Markdown |
| `isPromptBlockStart()` | Detect a new prompt block |
| `parseBlock()` | Parse one prompt block |
| `blockTier()` | Identify structural tier |
| `detectTier()` | Determine template compatibility |
| `parseCustomization()` | Extract Step 4 variables |
| `analyzeCustomization()` | Analyze variable occurrences |
| `derive()` | Generate derived prompt outputs |
| `buildPayloads()` | Construct named payloads |
| `payloads()` | Provide payload values |

These names are documented from the earlier source-level audit. Their exact signatures must be checked against v2.5.6 before code modification.

## 6.4 Parser Pipeline

```text
parseMarkdown()
       |
       v
Prompt Block Detection
       |
       v
parseBlock()
       |
       v
Section Classification
       |
       +---- Known Sections
       |
       +---- Unknown Sections
       |
       v
Template Tier Detection
       |
       v
Step 4 Variable Extraction
       |
       v
Section 14 Validation
       |
       v
Normalized Prompt Data
```

## 6.5 Legacy Compatibility

The system must distinguish:

- Older 9-section format.
- Existing 13-section format.
- New 14-section Template v5.2 format.

Older content must not be falsely classified as complete v5.2 content.

Legacy sections should remain readable where compatibility is supported.

## 6.6 Unknown Sections

Unknown sections must not be silently deleted.

They should be preserved for review.

An AI agent must not automatically convert an unknown heading into a known section without an approved mapping.

---

# PART 7 — TEMPLATE v5.2 AND 14-SECTION CONTRACT

## 7.1 Template Identity

The current v2.5.6 architecture is based on the approved Template v5.2 contract.

The 14-section format is the target standard for new content.

Older Template v5.0 and v5.1 references are historical compatibility sources.

## 7.2 Section Contract

The complete section contract must be obtained from the actual owner-approved Template v5.2 Markdown file.

The following section responsibilities are established by the documented Engine mappings:

| Section | Known Responsibility |
|---|---|
| Section 1 | Prompt Title |
| Section 3 | Before Image Prompt |
| Section 4 | Thumbnail ALT |
| Section 5 | Before / After ALT |
| Section 6 | Main Prompt |
| Section 7 | Negative Prompt |
| Section 9 | How To Use |
| Section 10 | Thumbnail Generator Prompt |
| Section 11 | Labels |
| Section 12 | Permalink |
| Section 13 | Search Description |
| Section 14 | Structured Defaults |

Sections not listed above must retain the exact names and definitions from the authoritative Template v5.2 file.

An AI agent must never invent missing section names.

## 7.3 Section 14

Section 14 is the structured defaults contract.

It supports three default contexts:

```text
BEFORE_DEFAULT
AFTER_DEFAULT
COPY_DEFAULT
```

Purpose:

- BEFORE_DEFAULT: recommended value for the Before context.
- AFTER_DEFAULT: recommended value for the After/editing context.
- COPY_DEFAULT: recommended value for direct public copying.

## 7.4 Step 4

Step 4 declares variables and their selectable options.

Example:

```text
[BACKGROUND TYPE]
- Natural Background
- Studio Background
- Outdoor Background
- Cinematic Background
```

Step 4 is the variable declaration source.

It is not automatically the source of an approved default.

## 7.5 Section 14 Relationship

Step 4 and Section 14 must be cross-validated.

Rules:

1. Every declared variable must have the required mapping.
2. Every mapping must refer to a declared variable.
3. Exact token spelling must match.
4. Duplicate tokens must be rejected.
5. Required defaults cannot be empty.
6. Non-applicable contexts must be explicitly represented according to the schema.
7. Missing and not-applicable are different states.
8. Negative Prompt occurrences must be included.
9. No first-option fallback is permitted.
10. Invalid metadata must block the relevant operation.

## 7.6 Variable Types

The v5.2 architecture identifies these variable types:

- Prompt-Specific.
- Reusable.
- Conditional.

The final data contract must define the exact semantics and validation requirements of each type.

## 7.7 Hybrid Variables

The architecture uses a hybrid variable system.

Variables can be declared with available options while also supporting appropriate manually entered values where the variable type permits.

The Engine must preserve:

- Variable identity.
- Exact token.
- Option list.
- Type.
- Applicability.
- Context-specific defaults.

---

# PART 8 — DEFAULTS MANAGER AND CUSTOMIZATION

## 8.1 Original Defaults

Original defaults are the immutable values supplied by the approved author/template mapping.

They must never be overwritten by user customization.

## 8.2 Working Values

Working values are the values currently displayed in the customization interface.

They can change as the user selects options.

## 8.3 Manual Overrides

Manual overrides are values explicitly entered or selected by the user.

They must be stored separately from original defaults.

## 8.4 Required Internal State

The target architecture separates:

```javascript
original_defaults
working_values
manual_overrides
resolved_copy_values
```

These are conceptual data structures. The exact implementation names must be confirmed in the source.

## 8.5 Quick Fill / Fill All Defaults

Purpose:

Populate applicable variables using approved recommended defaults.

Expected behavior:

1. Identify the active prompt.
2. Identify the relevant context.
3. Load validated defaults.
4. Populate working values.
5. Refresh the preview.
6. Preserve original defaults.

It must not automatically select the first Step 4 option.

## 8.6 Manual Selection

When the user changes a variable:

1. Update the working value.
2. Record a manual override where applicable.
3. Refresh the preview.
4. Keep original defaults unchanged.

## 8.7 Reset

Reset must:

- Clear manual overrides.
- Restore working values.
- Restore approved defaults.
- Refresh previews.
- Preserve original metadata.

## 8.8 Live Preview

The preview must represent the actual current values.

If a value changes, the relevant prompt preview must update.

Preview and Copy must use the same resolution rules.

## 8.9 Negative Prompt

Negative Prompt variables must be resolved according to their applicable mappings.

A Negative Prompt must not be copied as raw text if it contains required unresolved variables.

## 8.10 Conditional Variables

Conditional variables require context-aware handling.

If a variable is not applicable to an operation, it should not create an artificial missing-default error.

If it is applicable and required but missing, the operation must be blocked.

---

# PART 9 — SHARED PROMPT RESOLVER

## 9.1 Purpose

The Shared Resolver is the central copy-validation and text-resolution layer.

Every relevant copy action must use consistent resolution logic.

## 9.2 Resolver Responsibilities

1. Identify prompt.
2. Identify copy action.
3. Identify source.
4. Identify context.
5. Load approved defaults.
6. Apply permitted working values.
7. Apply permitted manual overrides.
8. Validate required values.
9. Detect unresolved placeholders.
10. Return READY or BLOCKED.

## 9.3 Conceptual Interface

```javascript
resolvePromptCopy({
  promptId,
  action: "copy-main",
  context: "copy",
  source: "universal-card",
  workingValues: {},
  manualOverrides: {}
});
```

This is the documented target contract, not a guarantee of the exact live function signature.

## 9.4 Result Contract

READY:

```json
{
  "status": "ready",
  "text": "Resolved prompt text",
  "missingDefaults": [],
  "unresolvedTokens": [],
  "invalidMappings": []
}
```

BLOCKED:

```json
{
  "status": "blocked",
  "text": "",
  "missingDefaults": ["[BLUR INTENSITY]"],
  "unresolvedTokens": ["[BLUR INTENSITY]"],
  "invalidMappings": [],
  "messageCode": "MISSING_REQUIRED_DEFAULT"
}
```

## 9.5 Resolution Priority

For customized copying:

1. Explicit permitted manual override.
2. Current valid working value.
3. Context-specific approved default.
4. Otherwise BLOCK.

For public Direct Copy:

Use COPY_DEFAULT.

Do not use previous browser customizations as the direct-copy default.

## 9.6 Copy Action Matrix

| Action | Required Behavior |
|---|---|
| Direct Copy | COPY_DEFAULT |
| Customize Copy | Current validated customization |
| Copy Negative | Resolve applicable Negative variables |
| Copy All | Resolve all required sections |
| Hero Copy | Use same resolver |
| Related Card Copy | Use same resolver |
| Keyboard Copy | Use same resolver |

## 9.7 Fail-Closed Behavior

BLOCK when:

- Required default missing.
- Invalid mapping.
- Prompt ID mismatch.
- Invalid schema.
- Required token unresolved.
- Required context unavailable.
- Metadata corrupt.

Never remove unresolved tokens merely to make a prompt appear copy-ready.

Never provide a Copy Anyway bypass for required unresolved values.

## 9.8 Clipboard Behavior

Clipboard writing must be awaited.

Success feedback and copy counters must update only after successful clipboard writing.

Failure must produce failure feedback.

---

# PART 10 — IMAGE STUDIO

## 10.1 Purpose

Image Studio prepares the prompt-related content and image assets required by the publishing workflow.

It combines original prompt data, customized previews, filename generation and source-image verification.

## 10.2 Main Content Cards

The documented Image Studio workflow uses this vertical sequence:

1. Before Prompt.
2. Before Title.
3. Main Prompt.
4. Negative Prompt.
5. After Title.
6. Thumbnail Generator Prompt.
7. Thumbnail Controls.

Desktop and mobile must preserve this vertical order.

Do not introduce a two-column layout that changes the approved order.

## 10.3 Before Prompt

Displays Section 3.

Expected controls:

- Copy Before Prompt.
- Copy Original Prompt.

The customized preview must reflect the current approved values.

The original-copy action must preserve the original prompt.

## 10.4 Before Title

Displays the Before image filename.

Expected action:

- Copy Before Title.

## 10.5 Main Prompt

Displays Section 6.

Expected actions:

- Copy Prompt.
- Copy Original Prompt.

The customized version must use current valid values.

## 10.6 Negative Prompt

Displays Section 7.

Expected actions:

- Copy Negative.
- Copy Prompt + Negative.

The combined output must follow the current resolver and validation rules.

## 10.7 After Title

Displays the After image filename.

Expected action:

- Copy After Title.

## 10.8 Thumbnail Generator Prompt

Displays Section 10.

Expected controls:

- Thumbnail style preset.
- Suffix selection.
- Copy Thumbnail Prompt.
- Copy With Source-Image Protection.

The source-image protection output must preserve the required original source identity and role.

## 10.9 Thumbnail Controls

The documented controls include:

- Add Before / After images.
- Choose Before.
- Choose After.
- Swap Before and After.
- Clear.

## 10.10 Filename Role Detection

The intended workflow recognizes image roles from filenames.

Example:

```text
Before.jpg
After.jpg
```

Upload order must not determine the final role.

The system should use explicit role assignment.

## 10.11 Image Validation

Required validation states:

| Condition | Expected Status |
|---|---|
| Before missing | ERROR |
| After missing | ERROR |
| Duplicate Before | ERROR |
| Duplicate After | ERROR |
| Correct pair verified | PAIR VERIFIED |

A valid pair must have one Before and one After image.

## 10.12 Swap

Swap Before and After must exchange the explicit roles.

The displayed filenames, previews and copy outputs must update consistently.

## 10.13 Clear

Clear removes the current image assignments and resets relevant validation states.

## 10.14 Original and Customized Preview

Original preview:

Unmodified source prompt.

Customized preview:

Current prompt using validated working values.

Never confuse these two states.

---

# PART 11 — THUMBNAIL SYSTEM

## 11.1 Purpose

The thumbnail system prepares prompt-related thumbnail generation content and filenames.

## 11.2 Thumbnail Inputs

- Prompt title.
- Thumbnail Generator Prompt.
- Style preset.
- Suffix.
- Image source requirements.
- Source-image protection rules.

## 11.3 Thumbnail Output

- Thumbnail Generator Prompt.
- Full Thumbnail Filename.
- Short Thumbnail Filename.
- Thumbnail ALT.
- Relevant preview.

## 11.4 Filename Structure

Documented example:

Full:

```text
1 Professional High-End Skin Retouching Prompt (2026)_cover.jpg
```

Short:

```text
1 P H-E S R P (2026)_cover.jpg
```

The output must preserve:

- Prompt numbering.
- Approved title.
- Year.
- Selected suffix.
- File extension.

## 11.5 Filename Actions

```text
Copy Thumbnail Full Title
Copy Thumbnail Short Title
```

## 11.6 Source Protection

When generating an editing thumbnail prompt, preserve the role of uploaded source images.

Do not instruct the generator to replace the source identity or introduce unrelated subject matter unless the author explicitly requests it.

## 11.7 Thumbnail Verification

Check:

- Correct title.
- Correct numbering.
- Correct suffix.
- Correct extension.
- Correct source protection.
- Correct image assignment.

---

# PART 12 — BLOG PUBLISHER

## 12.1 Purpose

Blog Publisher prepares Blogger-ready content fields.

Important:

The documented Publisher is a field-preparation and clipboard workflow. Do not claim automatic Blogger API publishing unless a verified integration exists.

## 12.2 Eight Publishing Blocks

The documented order is:

| No. | Publishing Block | Copy Action |
|---|---|---|
| 1 | Prompt Title | Copy Title |
| 2 | Thumbnail ALT | Copy Thumbnail Alt |
| 3 | Before ALT | Copy Before Alt |
| 4 | After ALT | Copy After Alt |
| 5 | Prompt + Negative + How To Use | Copy Full Body |
| 6 | Labels | Copy Labels |
| 7 | Permalink | Copy Permalink |
| 8 | Search Description | Copy Search Description |

## 12.3 Section Mapping

| Blogger Field | Source |
|---|---|
| Prompt Title | Section 1 |
| Thumbnail ALT | Section 4 |
| Before ALT | Section 5 |
| After ALT | Section 5 |
| Full Body | Sections 6 + 7 + 9 |
| Labels | Section 11 |
| Permalink | Section 12 |
| Search Description | Section 13 |

## 12.4 Manual Overrides

Documented Publisher fields support manual override behavior for relevant metadata.

Examples:

- Title.
- Labels.
- Permalink.
- Search Description.
- Body.

Manual overrides must remain distinguishable from source values.

## 12.5 Revert

Where supported, the user should be able to restore the original library-derived value.

The Engine must not silently discard the source value when a manual override is made.

## 12.6 Full Body Rules

Full Body must contain only:

- Main Prompt.
- Negative Prompt.
- How To Use.

Before Image Prompt is excluded.

## 12.7 Publishing Checklist

Before pasting into Blogger:

- Title checked.
- ALT checked.
- Labels checked.
- Permalink checked.
- Search Description checked.
- Full Body checked.
- Public/private content checked.
- Images checked.
- Metadata checked.

## 12.8 Actual Publishing

1. Generate publishing package.
2. Review all eight blocks.
3. Copy the required fields.
4. Open Blogger Dashboard.
5. Open the relevant post.
6. Paste each field.
7. Add images.
8. Preview.
9. Verify formatting.
10. Publish.
11. Open the live URL.
12. Test Universal Card.

---

# PART 13 — ENGINE EXPORTS AND DATA PAYLOADS

## 13.1 Known Payload Builder

The previous technical mapping identified:

```javascript
derive(p, options)
buildPayloads(p)
payloads(p)
```

Their exact current v2.5.6 signatures must be source-verified.

## 13.2 Known Payload Categories

| Payload | Purpose |
|---|---|
| `copyBeforePrompt` | Before Image Prompt |
| `copyPrompt` | Main Prompt |
| `copyNegative` | Negative Prompt |
| `copyPromptNegative` | Main + Negative |
| `copyFullBody` | Public Full Body |
| `copyThumbPrompt` | Thumbnail Prompt |
| `copyThumbPromptProtected` | Protected Thumbnail Prompt |
| `copyTitle` | Post Title |
| `copyThumbAlt` | Thumbnail ALT |
| `copyBeforeAlt` | Before ALT |
| `copyAfterAlt` | After ALT |
| `copyLabels` | Blogger Labels |
| `copyPermalink` | Blogger Permalink |
| `copySearchDesc` | Search Description |

## 13.3 Original and Customized Payloads

The Engine must preserve both:

- Original source payload.
- Customized derived payload.

The original source must remain available after customization.

## 13.4 Export Types

The export workflow should distinguish between:

- Markdown library.
- HTML publishing output.
- JSON structured data.
- Validation report.
- Publishing fields.
- Image/thumbnail-related text outputs.

The exact export buttons, file extensions and schemas must be verified against the current v2.5.6 build.

Do not claim an export format exists simply because an older Engine supported it.

---

# PART 14 — AI PROMPT CREATION WORKFLOW

## 14.1 New Library Creation

1. Select the approved category.
2. Select the approved subcategory.
3. Check the Master Knowledge Base.
4. Define the prompt topic.
5. Define the target user.
6. Define the expected result.
7. Select the intended AI tools.
8. Prepare the prompt library.
9. Define variables.
10. Prepare Section 14 defaults.
11. Import into Engine.
12. Validate.
13. Preview.
14. Export.

## 14.2 Prompt Quality Requirements

Every prompt must be:

- Specific.
- Clear.
- Actionable.
- Relevant to the selected category.
- Compatible with the stated AI tool.
- Free from unnecessary repetition.
- Grammatically correct.
- Technically meaningful.

## 14.3 AI Tool Compatibility

The AI Tool declaration must be accurate.

Do not claim a feature works in a particular AI product without confirming that product supports it.

Avoid obsolete product names.

## 14.4 Prompt Versioning

A prompt update must preserve:

- Prompt identity.
- Existing valid content.
- Variable compatibility.
- Correct category.
- Correct metadata.

Record material changes.

---

# PART 15 — SEO AND BLOG DISCOVERY

## 15.1 SEO Responsibilities

The Engine and Blog must support:

- Search-friendly titles.
- Search descriptions.
- Clean permalinks.
- Image ALT text.
- Correct labels.
- Internal links.
- Structured content.
- Canonical URL integrity.

## 15.2 Search Description

The description should clearly explain the benefit of the prompt.

It must not contain fabricated performance claims.

## 15.3 Permalink

The permalink should be:

- Readable.
- Relevant.
- Unique.
- Stable.

Avoid changing existing live post URLs without approval and a redirect plan.

## 15.4 Image ALT

ALT text must describe the image accurately.

Before and After ALT descriptions must not be swapped.

## 15.5 Search Console

Search Console reports are used to monitor:

- Indexing.
- Crawling.
- Search performance.
- Coverage issues.
- Page experience signals where available.

A successful Engine export does not guarantee search indexing.

---

# PART 16 — BLOGGER METADATA INTEGRATION

## 16.1 Integration Objective

The Blogger card must receive the same approved variable/default information that the Engine validates.

## 16.2 Target Data Flow

```text
Engine v2.5.6
      |
      v
Template v5.2
      |
      v
Section 14 Validation
      |
      v
Structured Metadata
      |
      v
Blogger Post
      |
      v
Universal Card
      |
      v
Metadata Ingestion
      |
      v
Prompt Object
      |
      v
Shared Resolver
      |
      v
Copy Validation
      |
      v
Clipboard
```

## 16.3 Metadata Fields

The proposed v5.2 metadata contract includes:

- Schema version.
- Template version.
- Prompt ID.
- Variable IDs.
- Exact variable tokens.
- Variable types.
- Applicability.
- BEFORE_DEFAULT.
- AFTER_DEFAULT.
- COPY_DEFAULT.
- Legacy marker where applicable.
- Integrity/version marker.

## 16.4 Storage Mechanism

The exact Blogger storage mechanism must be selected only after testing:

- XML validity.
- Blogger Compose sanitization.
- DOM availability.
- Metadata size.
- Script safety.
- Theme compatibility.

Potential mechanisms must not be treated as approved until tested.

## 16.5 Private Metadata

Defaults metadata must not appear as visible public post text.

It must not damage Blogger Compose content.

It must be validated before use.

---

# PART 17 — LEGACY MIGRATION

## 17.1 Purpose

Legacy migration upgrades older prompt records to the new v5.2 structured defaults contract.

## 17.2 Migration Process

1. Identify the legacy post.
2. Read its existing prompt.
3. Identify all variables.
4. Identify Step 4 options.
5. Check existing defaults.
6. Identify missing mappings.
7. Request approved author mappings.
8. Validate the mappings.
9. Preview the result.
10. Obtain approval.
11. Generate metadata.
12. Test the migrated prompt.
13. Publish the approved update.

## 17.3 Strict Migration Rules

Never invent:

- BEFORE_DEFAULT.
- AFTER_DEFAULT.
- COPY_DEFAULT.
- Variable identity.
- Missing option lists.
- Author intent.

Do not assume the first option is the recommended value.

## 17.4 Missing Mappings

If required mappings are missing:

```text
MIGRATION STATUS: BLOCKED
REASON: REQUIRED AUTHOR MAPPING MISSING
```

The post remains unmigrated until authoritative mappings are provided.

## 17.5 Migration Safety

Migration must not rewrite unrelated public post content.

The original post must be preserved.

The migration must be reviewable and reversible.

---

# PART 18 — QA, REGRESSION AND TESTING

## 18.1 General Rule

Every functional change requires regression testing.

A patch that fixes one button but breaks another is not a successful patch.

## 18.2 Parser Tests

- Markdown import.
- BOM.
- CRLF.
- LF.
- Prompt detection.
- Section parsing.
- Unknown section preservation.
- Legacy recognition.
- v5.2 recognition.

## 18.3 Variable Tests

- Step 4 extraction.
- Section 14 extraction.
- Exact token matching.
- Duplicate detection.
- Applicability.
- Missing defaults.
- Invalid mappings.
- Negative Prompt occurrences.

## 18.4 Customization Tests

- Open popup.
- Switch prompts.
- Quick Fill.
- Manual select.
- Manual input.
- Live Preview.
- Reset.
- Copy Main.
- Copy Negative.
- Copy All.

## 18.5 Image Studio Tests

- Before Prompt preview.
- After/Before role assignment.
- Upload order independence.
- Duplicate detection.
- Swap.
- Clear.
- Filename generation.
- Thumbnail prompt.
- Source protection.
- Customized preview.

## 18.6 Publisher Tests

- Title.
- Thumbnail ALT.
- Before ALT.
- After ALT.
- Full Body.
- Labels.
- Permalink.
- Search Description.
- Manual override.
- Revert.
- Copy success.

## 18.7 Blogger Integration Tests

- Valid metadata.
- Invalid metadata.
- Missing metadata.
- Prompt ID mismatch.
- Section 14 validation.
- XML escaping.
- Blogger Compose sanitization.
- Universal Card initialization.
- Shared Resolver.
- Clipboard failure.

## 18.8 Stress Tests

Use:

- Single prompt.
- 10 prompts.
- 25 prompts.
- 50 prompts.

Check:

- No lost records.
- No duplicate identities.
- No unresolved tokens.
- No malformed exports.
- No cross-prompt state leakage.

## 18.9 Acceptance Rule

A test report must state:

- Test ID.
- Scenario.
- Expected result.
- Actual result.
- PASS / FAIL.
- Evidence.
- Remaining issue.

Never declare PASS without a real result.

---

# PART 19 — KNOWN SOURCE-LEVEL RISKS AND OPEN ITEMS

This section is especially important for AI agents.

## 19.1 Previous Engine Baseline

The Phase 0.2 technical audit inspected an earlier baseline:

- Engine v2.5.5.
- Template v5.0.
- Blogger XML supplied at that time.

That audit identified:

1. A 13-section canonical parser.
2. No complete Section 14 contract in that baseline.
3. Negative Prompt replacement limitations.
4. Raw parsed strings used by Blogger copy functions.
5. First-option Quick Fill behavior.
6. Missing default validation.
7. Divergent built-in and external template versions.
8. Legacy Copy Anyway behavior.

These findings describe the audited earlier source, not automatically the final v2.5.6 implementation.

## 19.2 v2.5.6 Automated Test History

Project records report:

- 21 shared-contract checks passed.
- 23 targeted checks passed.
- 10 additional checks passed.

These results must be retained as historical test evidence.

They do not prove every live Blogger path has passed.

## 19.3 Prompt Switching Risk

A previously identified issue involves:

```javascript
openCustomizePromptPopup()
```

The reported risk:

Default initialization occurred before `window.cpActiveState` was assigned.

Potential result:

Opening a second prompt could accidentally reuse the previous prompt's defaults.

Required regression:

1. Open Prompt A.
2. Confirm Prompt A defaults.
3. Close popup.
4. Open Prompt B.
5. Confirm Prompt B defaults.
6. Verify no Prompt A values remain.
7. Repeat with different variable counts.

Do not close this issue without testing the latest source.

## 19.4 Live Blogger Verification

The following areas require separate live acceptance:

- Direct Copy.
- Customize Prompt.
- Quick Fill.
- Manual customization.
- Reset.
- Negative Prompt.
- Copy All.
- Hero Copy.
- Prompt switching.
- Legacy post behavior.
- Blogger metadata ingestion.

## 19.5 Unresolved Technical Decisions

The exact authoritative data contract must settle:

- Section 14 grammar.
- Variable ID policy.
- Required versus optional defaults.
- Not-applicable representation.
- Negative Prompt variable rules.
- Direct Copy behavior for context-specific variables.
- Blogger metadata storage.
- Metadata size limits.
- Legacy direct-copy policy.
- Persistence of manual customization.

An agent must not invent these decisions.

---

# PART 20 — GITHUB AND VERSION MANAGEMENT

## 20.1 Main Engine Repository

Repository:

https://github.com/drm442001/MGS-Intelligent-Prompt-System

Working branch:

```text
arena/4284fac7-mgs-intelligent-prompt-system
```

## 20.2 Documented Commits

Initial v2.5.6 deliverables:

```text
8a9dfef2b9b69cf1b1241794589f5de9b5e0a65f
```

Subsequent documented work includes:

```text
94ae2d8d133ac0e34566bbf3362d1f0b8f4e72a1
4a8e8fa8b78b445737cfe91e3fe164318bd18bb5
```

An agent must inspect the current branch HEAD before assuming which commit is the latest.

## 20.3 Source of Truth

Use the actual latest approved repository source.

Do not assume:

- An older uploaded file is the current file.
- A previous commit is the current HEAD.
- A test branch is production.
- A local modified file has been pushed.
- A commit message proves successful deployment.

## 20.4 Backup Rules

Before any source modification:

1. Identify the exact source.
2. Verify its version.
3. Create a backup.
4. Inspect dependencies.
5. Prepare a minimal patch.
6. Compare before and after.
7. Run tests.
8. Record commit.
9. Verify pushed source.
10. Update documentation.

## 20.5 No Unauthorized Changes

Do not modify Blogger XML, Engine source, templates or prompt libraries merely because this document describes them.

Documentation access does not authorize code changes.

---

# PART 21 — AI AGENT OPERATING PROCEDURE

## 21.1 Agent Initialization

When an AI agent receives this document:

STEP 1 — Read the complete document.

STEP 2 — Identify the user's requested task.

STEP 3 — Determine the affected component.

STEP 4 — Check the latest authoritative source.

STEP 5 — Identify the current version.

STEP 6 — Read the relevant code and dependencies.

STEP 7 — Compare current behavior against this document.

STEP 8 — Identify confirmed gaps.

STEP 9 — Prepare an implementation or analysis plan.

STEP 10 — Wait for approval if the task requires authorization.

## 21.2 Agent Modes

### MODE A — KNOWLEDGE

Purpose:

Explain the system.

No code changes.

### MODE B — AUDIT

Purpose:

Inspect and report.

No modifications.

### MODE C — PLAN

Purpose:

Prepare architecture, workflow or patch plan.

No modifications.

### MODE D — IMPLEMENT

Purpose:

Implement an explicitly authorized change.

Must use backups and phased testing.

### MODE E — TEST

Purpose:

Run tests and report results.

No unrelated modifications.

### MODE F — DOCUMENT

Purpose:

Update documentation to match verified source.

Do not change the application unless separately authorized.

## 21.3 Implementation Phases

```text
PHASE 0 — SOURCE DISCOVERY
PHASE 1 — TECHNICAL AUDIT
PHASE 2 — ROOT CAUSE ANALYSIS
PHASE 3 — IMPLEMENTATION PLAN
PHASE 4 — APPROVED PATCH
PHASE 5 — UNIT TEST
PHASE 6 — INTEGRATION TEST
PHASE 7 — REGRESSION TEST
PHASE 8 — LIVE VERIFICATION
PHASE 9 — DOCUMENTATION
PHASE 10 — RELEASE REPORT
```

## 21.4 Code Preservation

Agents must:

- Preserve working functionality.
- Avoid duplicate functions.
- Avoid duplicate event handlers.
- Preserve public APIs where required.
- Preserve UI behavior.
- Preserve existing labels and URLs.
- Preserve XML compatibility.
- Avoid unnecessary rewrites.
- Avoid unrelated styling changes.

## 21.5 Blogger XML Safety

For XML modifications:

- Preserve valid XML.
- Escape `&`.
- Escape `<` and `>` where required.
- Validate embedded JavaScript.
- Validate CDATA usage.
- Check script boundaries.
- Test Blogger upload compatibility.
- Preserve unrelated theme sections.

## 21.6 Reporting

Every implementation report must include:

1. Task objective.
2. Source inspected.
3. Source version.
4. Existing behavior.
5. Root cause.
6. Files modified.
7. Changes implemented.
8. Tests performed.
9. Test evidence.
10. Known issues.
11. Backup verification.
12. Commit ID.
13. Final status.

---

# PART 22 — MASTER END-TO-END WORKFLOWS

## 22.1 Create New Prompt Library

```text
IDEA
 |
 v
CATEGORY SELECTION
 |
 v
SUBCATEGORY SELECTION
 |
 v
MASTER KNOWLEDGE BASE
 |
 v
TEMPLATE v5.2
 |
 v
PROMPT WRITING
 |
 v
STEP 4 VARIABLES
 |
 v
SECTION 14 DEFAULTS
 |
 v
MARKDOWN IMPORT
 |
 v
PARSER
 |
 v
VALIDATION
 |
 v
CUSTOMIZATION PREVIEW
 |
 v
IMAGE STUDIO
 |
 v
THUMBNAIL PREPARATION
 |
 v
BLOG PUBLISHER
 |
 v
EXPORT
 |
 v
BLOGGER COMPOSE
 |
 v
LIVE POST
 |
 v
UNIVERSAL CARD TEST
 |
 v
FINAL QA
```

## 22.2 Update Existing Prompt Library

1. Load existing source.
2. Identify version.
3. Import.
4. Parse.
5. Compare.
6. Identify errors.
7. Make approved corrections.
8. Preserve original content.
9. Validate.
10. Preview.
11. Export.
12. Test.

## 22.3 Create and Publish Individual Post

1. Select category.
2. Select subcategory.
3. Prepare title.
4. Prepare prompt.
5. Prepare negative prompt.
6. Prepare variable declarations.
7. Prepare defaults.
8. Prepare Before/After assets.
9. Prepare thumbnail.
10. Generate publishing fields.
11. Review all fields.
12. Publish through Blogger.
13. Verify live URL.
14. Test card.
15. Test copy.
16. Test customization.

## 22.4 Migrate Legacy Post

1. Retrieve legacy post.
2. Detect template tier.
3. Extract variables.
4. Identify missing mappings.
5. Obtain approved mappings.
6. Validate.
7. Preview.
8. Approve.
9. Generate metadata.
10. Publish.
11. Test.
12. Record migration status.

## 22.5 Diagnose Copy Failure

```text
COPY FAILURE
     |
     v
IDENTIFY ACTIVE PROMPT
     |
     v
CHECK PROMPT ID
     |
     v
CHECK METADATA
     |
     v
CHECK STEP 4
     |
     v
CHECK SECTION 14
     |
     v
CHECK APPLICABILITY
     |
     v
CHECK DEFAULTS
     |
     v
CHECK UNRESOLVED TOKENS
     |
     +------ INVALID / MISSING
     |             |
     |             v
     |           BLOCK
     |
     v
RESOLVER READY
     |
     v
CLIPBOARD WRITE
     |
     +------ SUCCESS → CONFIRM
     |
     +------ FAILURE → ERROR
```

---

# PART 23 — MASTER ACCEPTANCE CHECKLIST

## A. Website

- [ ] Homepage.
- [ ] Navigation.
- [ ] Categories.
- [ ] Subcategories.
- [ ] Search.
- [ ] Individual posts.
- [ ] Images.
- [ ] SEO.
- [ ] Responsive layout.

## B. Universal Card

- [ ] Card rendering.
- [ ] Before/After slider.
- [ ] Slideshow.
- [ ] Prompt preview.
- [ ] Copy dropdown.
- [ ] Customize popup.
- [ ] My Collection.
- [ ] Hero controls.
- [ ] Shared Resolver.
- [ ] Clipboard success.

## C. Engine

- [ ] Markdown import.
- [ ] Parser.
- [ ] Legacy detection.
- [ ] v5.2 parsing.
- [ ] Step 4.
- [ ] Section 14.
- [ ] Variable registry.
- [ ] Defaults Manager.
- [ ] Quick Fill.
- [ ] Manual overrides.
- [ ] Live Preview.
- [ ] Reset.
- [ ] Negative Prompt resolution.
- [ ] Copy All.
- [ ] Export.

## D. Image Studio

- [ ] Before Prompt.
- [ ] Before Title.
- [ ] Main Prompt.
- [ ] Negative Prompt.
- [ ] After Title.
- [ ] Thumbnail Generator Prompt.
- [ ] Image role detection.
- [ ] Duplicate detection.
- [ ] Swap.
- [ ] Clear.
- [ ] Thumbnail filenames.
- [ ] Source protection.

## E. Blog Publisher

- [ ] Title.
- [ ] Thumbnail ALT.
- [ ] Before ALT.
- [ ] After ALT.
- [ ] Full Body.
- [ ] Labels.
- [ ] Permalink.
- [ ] Search Description.
- [ ] Manual overrides.
- [ ] Revert.
- [ ] Copy controls.

## F. Integration

- [ ] Metadata export.
- [ ] Metadata ingestion.
- [ ] Schema validation.
- [ ] Prompt identity.
- [ ] Default resolution.
- [ ] Legacy migration.
- [ ] XML compatibility.
- [ ] Blogger Compose.
- [ ] Live Blogger testing.

---

# PART 24 — GLOSSARY

| Term | Meaning |
|---|---|
| MGS | Motion Graphics Studio |
| PLE | Prompt Library Engine |
| Universal Card | Blogger prompt card |
| Template v5.2 | Current target 14-section template |
| Step 4 | Variable declarations and options |
| Section 14 | Structured default mappings |
| BEFORE_DEFAULT | Before-context default |
| AFTER_DEFAULT | After-context default |
| COPY_DEFAULT | Direct-copy default |
| Quick Fill | Fill applicable approved defaults |
| Working Values | Current customization values |
| Manual Override | User-selected replacement |
| Resolver | Prompt resolution and validation layer |
| Fail-Closed | Block unsafe or incomplete operations |
| Image Studio | Image-related prompt preparation |
| Thumbnail Studio | Thumbnail prompt and filename preparation |
| Publisher | Blogger publishing field preparation |
| Legacy Migration | Upgrading older prompt records |
| Regression | Retesting existing functionality |

---

# PART 25 — MASTER AI AGENT SYSTEM PROMPT

## MGS UNIVERSAL AGENT INSTRUCTION

You are an AI technical assistant working with the Motion Graphics Studio ecosystem.

Your responsibility is to understand and preserve the complete relationship between:

- Motion Graphics Studio Blogger website.
- Blogger XML Theme.
- Universal Card v2.1.
- Prompt Library Engine v2.5.6.
- Universal Prompt Template v5.2.
- Master Knowledge Base.
- Section 14 Defaults Manager.
- Shared Prompt Resolver.
- Image Studio.
- Thumbnail System.
- Blog Publisher.
- GitHub source control.

### Mandatory Instructions

1. Read this documentation before beginning work.
2. Verify the current source version.
3. Never assume an old file is the current production source.
4. Never invent missing prompt defaults.
5. Never use the first option as an automatic default.
6. Never bypass the Shared Resolver.
7. Never silently remove unresolved placeholders.
8. Preserve original prompt data.
9. Keep public and private content separate.
10. Preserve Blogger XML compatibility.
11. Preserve existing working UI and functionality.
12. Use phased implementation.
13. Perform regression testing.
14. Record all source changes.
15. Report unverified functionality honestly.

### When Information Is Missing

Do not guess.

Identify:

- Missing information.
- Why it is required.
- Which component depends on it.
- What evidence or approval is needed.

### When a Bug Is Reported

Perform:

1. Source discovery.
2. Reproduction.
3. Root cause analysis.
4. Impact analysis.
5. Minimal patch planning.
6. Authorized implementation.
7. Regression testing.
8. Final reporting.

### Final Objective

Maintain MGS as one reliable, consistent, scalable and production-ready creative publishing ecosystem.

The Blog, Engine, Template and Universal Card must operate under one consistent data contract.

**This document is the common operational knowledge base for every AI model and agent working on MGS.**

---

# DOCUMENT END

**Document ID:** MGS-MSD-002  
**Version:** 2.0.0  
**System:** Motion Graphics Studio  
**Engine:** Prompt Library Engine v2.5.6  
**Template:** v5.2  
**Universal Card:** v2.1

**Document Classification:** Master Technical Reference  
**Intended Use:** AI Agent Initialization, Technical Auditing, Development, QA, Maintenance and Documentation.