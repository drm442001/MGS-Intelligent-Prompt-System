# MGS Intelligent Prompt System v1.0
## Phase 0 — Source Audit Report

**Audit status:** Static source inspection completed for the three supplied GitHub files  
**Implementation status:** No source code modified  
**Audit baseline:** Current `main` branch URLs supplied by the user  
**Important limitation:** This is a source-level audit. Browser runtime, live Blogger rendering, XML import, and clipboard behavior have not yet been executed.

### 1. Source files inspected

| Component | Source | Size indicated by source view |
|---|---|---:|
| Blogger XML Theme | [Blogger XML Theme.xml](https://raw.githubusercontent.com/drm442001/MGS-Intelligent-Prompt-System/refs/heads/main/Blogger%20XML%20Theme.xml) | 18,037 lines |
| Prompt Library Engine | [Prompt Library Engine v2.5.5.html](https://raw.githubusercontent.com/drm442001/MGS-Intelligent-Prompt-System/refs/heads/main/Prompt%20Library%20Engine%20v2.5.5.html) | 4,211 lines |
| Template | [Template v5.0.md](https://raw.githubusercontent.com/drm442001/MGS-Intelligent-Prompt-System/refs/heads/main/Template%20v5.0.md) | 204 lines |

### 2. Executive findings

1. The three files are not aligned to one template version. The external Markdown file is v5.0, while the Engine's embedded downloadable template is v5.1.
2. The Engine's parser declares 13 canonical sections. There is no Section 14 entry in the inspected parser section.
3. The Blogger direct-copy resolver returns the parsed main and negative prompt strings as-is. It does not resolve Section 14 defaults.
4. The Blogger Customize Prompt workflow parses Step 4 variables/options, but the quick-fill function selects the first listed option. That is not equivalent to an explicit AI-recommended default value.
5. The Blogger customized-copy function removes remaining bracket placeholders and offers a “Copy anyway?” confirmation when variables remain unfilled. This conflicts with the locked BLOCK rule.
6. The Engine contains a two-level MGS taxonomy whitelist that differs structurally from the list of template-level prompt categories. The embedded v5.1 template explicitly warns that template categories are not automatically Blogger top-level categories.
7. The external v5.0 template still contains `2026-tutorial`; the Engine's embedded v5.1 template omits it and adds explicit no-year rules. The two template sources are therefore materially different.
8. The Engine has drag-and-drop event handlers in source. Their presence does not prove successful browser runtime behavior.
9. No v5.2 Section 14 defaults schema or cross-component Data Contract is implemented in these three inspected sources.

### 3. Component audit

#### A. Blogger XML Theme

Relevant source locations:
- Copy data resolver and copy handlers: approximately lines 12149–12215.
- Customize Prompt parser and UI: approximately lines 17319–17468.
- Quick Fill: approximately lines 17535–17550.
- Customized copy and missing-variable behavior: approximately lines 17628–17668.
- Unified post data extraction and popup initialization: approximately lines 17876–18029.

Observed behavior:
- `getCopyData(card)` returns `_parsedPrompt`, `_parsedNegativePrompt`, and `hasNegative`.
- `copyPromptOnly`, `copyNegativePrompt`, and `copyAllPrompt` use that returned text.
- `cpParseStep4` extracts variable names and option lists from the Step 4 block.
- `quickFillAllVars()` selects `v.options[0]` when no selection exists.
- `copyCustomizedPrompt()` replaces selected values, strips remaining bracket-like tokens, and may ask the user to confirm copying with unfilled variables.

Phase 0 conclusion:
- A new structured metadata reader and a deterministic default resolver will be required.
- Original defaults, current working values, and manual overrides must be separate state layers.
- The BLOCK validation must run before every copy path, not only inside the Customize popup.
- Existing card discovery, copy dropdown, feedback, copy counters, hero preview, and popup entry points are integration dependencies to preserve.

#### B. Prompt Library Engine v2.5.5

Relevant source locations:
- Canonical parser section list: approximately lines 361–382.
- Validation taxonomy: approximately lines 1176–1225 onward.
- Prompt derivation and output mapping: approximately lines 1091–1126 onward.
- Validation of prompt variables: approximately lines 1392–1462.
- Drag-and-drop wiring: approximately lines 3850–3874.
- Embedded downloadable template: approximately lines 3894 onward.

Observed behavior:
- The canonical `SECTIONS` array defines sections 1–13.
- The Engine preserves legacy keys and supports legacy libraries.
- Existing Step 4 validation can warn about case mismatch, malformed variable declarations, and orphan placeholders.
- The Engine's built-in `TEMPLATE_TEXT` is titled v5.1 and includes no-year rules absent from the external v5.0 source.
- The built-in v5.1 template includes a taxonomy note requiring mapping of template categories to Blogger categories.
- The Engine's whitelist defines Blogger top-level categories and their child labels.
- The source contains dragenter, dragover, dragleave, and drop handlers.

Phase 0 conclusion:
- Add Section 14 support without breaking 9-section and 13-section parsing.
- Add a versioned structured defaults parser and validator.
- Add a stable internal representation for variable identity, type, before/after/copy defaults, and manual override state.
- Reconcile the embedded template and external template so the Engine does not silently generate a different version.
- Runtime drag-and-drop testing remains mandatory.

#### C. External Template v5.0

Observed structure:
1. POST TITLE
2. INTRODUCTION
3. BEFORE IMAGE PROMPT
4. ALT TEXT - THUMBNAIL IMAGE
5. ALT TEXT - BEFORE / AFTER IMAGES
6. PROMPT
7. NEGATIVE PROMPT
8. COMPATIBLE AI TOOLS
9. HOW TO USE THIS PROMPT
10. THUMBNAIL IMAGE GENERATOR PROMPT
11. LABELS (SEO)
12. PERMALINK
13. SEARCH DESCRIPTION

Observed rules:
- Step 4 in Section 9 is the source of truth for variables.
- Exact bracket-token matching is required.
- The external v5.0 secondary-label list includes `2026-tutorial`.
- The external v5.0 category list contains prompt-category names such as Photo Retouch, Photo Cleaning, Wedding Edit, Skin Retouch, Object Removal, and others.
- The external v5.0 Full Body mapping is Sections 6 + 7 + 9; Section 3 is excluded.
- The external template specifies a 1200×630 thumbnail and a Before/After split-screen concept.

Phase 0 conclusion:
- v5.2 must explicitly define Section 14 and how it binds to Step 4 variables.
- Do not silently treat template-level categories as Blogger top-level categories.
- The 2026 label must be reviewed and removed or retained by explicit decision; it must not survive accidentally.
- The legacy and 13-section formats need documented migration rules.

### 4. Critical confirmed gaps

| ID | Gap | Severity | Component(s) |
|---|---|---|---|
| G-01 | Direct Copy does not resolve recommended defaults | Critical | Blogger |
| G-02 | Missing values can still reach a copy-confirmation path | Critical | Blogger |
| G-03 | Section 14 is not part of canonical Engine parser | Critical | Engine |
| G-04 | Embedded v5.1 template differs from external v5.0 | High | Engine / Template |
| G-05 | Quick Fill uses first Step 4 option, not a dedicated recommended default | High | Blogger |
| G-06 | Original defaults and user manual overrides are not represented as separate structured layers | High | Blogger / Engine |
| G-07 | Template category names and Blogger taxonomy are different levels | High | Template / Engine |
| G-08 | External v5.0 includes `2026-tutorial` | Medium | Template |
| G-09 | Runtime behavior is not established by static source inspection | High | All |

### 5. Phase 0 exit criteria

Phase 0 can be marked fully closed only after:
- The exact source files are frozen as read-only baselines with checksums.
- The full parser/export/publisher mapping is documented.
- The Blogger Universal Card and Customize Prompt data path is mapped.
- The final Data Contract is reconciled with the locked architecture.
- Runtime test cases are defined for copy blocking, defaults, manual overrides, legacy posts, and UI regression.
- The user approves the audit and gap analysis before Phase 1.

**No implementation is authorized by this report.**
