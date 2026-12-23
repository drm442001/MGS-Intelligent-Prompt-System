# MGS Intelligent Prompt System v1.0
## Phase 0.2 — Deep Technical Mapping
### Parser · Exporter · Blogger Publisher · All Copy Paths

**Status:** Source-level technical mapping completed  
**Baseline:** User-supplied `main` branch files  
**Implementation:** Not started; no source files modified  
**Runtime:** Browser/Blogger runtime verification remains pending

---

## 1. Source baseline

| Component | File | Current version / structure |
|---|---|---|
| Blogger Theme | Blogger XML Theme.xml | Current supplied XML, 18,037 lines |
| Engine | Prompt Library Engine v2.5.5.html | v2.5.5, 4,211 lines |
| Template | Template v5.0.md | 13-section format, 204 lines |

The Engine's built-in downloadable template is v5.1 while the supplied external Markdown template is v5.0. They are not identical sources and must be reconciled before implementation.

---

## 2. Parser Mapping — Engine v2.5.5

### 2.1 Current parser flow

`Markdown input`
→ `parseMarkdown()`
→ prompt block detection
→ `parseBlock()`
→ section heading classification
→ `fields / raw / customSections`
→ Step 4 customization extraction
→ variable occurrence analysis
→ validation
→ `derive()`
→ payload registry.

### 2.2 Parser source map

| Stage | Function / structure | Current behavior | v5.2 requirement |
|---|---|---|---|
| Canonical section list | `SECTIONS` | Sections 1–13 | Add Section 14 with stable key, label and order |
| Input normalization | `parseMarkdown()` | Removes BOM; normalizes CRLF/CR to LF | Preserve |
| Prompt block detection | `isPromptBlockStart()` / `parseMarkdown()` | Detects prompt blocks; preserves footer/trailer | Preserve and add v5.2 fixtures |
| Section parsing | `parseBlock()` | Maps known headings to fields; unknown headings retained | Add exact Section 14 recognition; do not swallow it as unknown |
| Tier detection | `blockTier()` / `detectTier()` | Detects v5.0, legacy, compact4, mixed | Add v5.2 tier while retaining old tiers |
| Step 4 variables | `parseCustomization()` and `analyzeCustomization()` | Extracts variable names/options and counts occurrences in Before/Main/Thumbnail | Keep Step 4 as variable declaration/compatibility source; cross-check Section 14 |
| Variable replacement | `applyValues()` | Replaces in Before/Main/Thumbnail only | Context-aware resolver for Before/Main/Negative/Thumbnail/Copy |
| Derivation | `derive()` | Builds original/customized output fields | Use structured defaults and return validation state |
| Payload registry | `buildPayloads()` / `payloads()` | Produces named copy values for UI and Publisher | Expose resolved and blocked states; never silently fall back |

### 2.3 Existing variable analysis limitation

Current variable occurrence analysis counts:
- Section 3 Before (`S3`)
- Section 6 Main Prompt (`S6`)
- Section 10 Thumbnail (`S10`)
- Other occurrences in How To Use, Negative Prompt, Introduction.

However, current `applyValues()` replaces tokens only in:
- `raw.before`
- `raw.prompt`
- `raw.thumb`

It does not replace tokens in `raw.negative`. The v5.2 design must not assume that current Engine replacement already handles Negative Prompt variables.

### 2.4 Proposed canonical internal variable object

This is a target design proposal, not existing code:

```json
{
  "variable_id": "stable-id",
  "name": "BACKGROUND ELEMENTS TO REMOVE",
  "token": "[BACKGROUND ELEMENTS TO REMOVE]",
  "type": "prompt_specific",
  "applicability": {
    "before": true,
    "after": true,
    "negative": false,
    "thumbnail": true
  },
  "defaults": {
    "before": "author-recommended raw-scene value",
    "after": "author-recommended edited-scene value",
    "copy": "recommended direct-copy value"
  }
}
```

Final schema must define whether a context is required, optional, or intentionally not applicable. `not_applicable` must be distinct from a missing/empty required default.

### 2.5 Parser validation rules to add

1. Section 14 exists exactly once in v5.2 prompt blocks.
2. Every Step 4 variable has exactly one Section 14 record.
3. Every Section 14 record maps to a declared Step 4 variable.
4. Exact placeholder spelling and case are preserved.
5. Duplicate variable IDs or duplicate exact tokens are errors.
6. Same variable name with different meanings must be an error after explicit author review; semantic similarity alone is only a warning.
7. Prompt-Specific, Reusable and Conditional types are explicit.
8. Each required context has a non-empty default.
9. Every default is checked for accidental unresolved placeholders.
10. Negative Prompt occurrences are included in the context scan.
11. Legacy 9-section and existing 13-section libraries remain readable.
12. Malformed Section 14 must fail validation, not be silently ignored as an unknown custom section.

---

## 3. Exporter Mapping — Engine payload construction

### 3.1 Existing payload architecture

`derive(p, options)` constructs:
- `S3` Before Image Prompt
- `S6` Main Prompt
- `S7` Negative Prompt
- `S9` How To Use
- `thumb` Thumbnail Generator Prompt
- `fullBody`
- `promptNegative`
- `allSettings`
- alt text, labels, permalink, search description and filenames.

`buildPayloads(p)` creates `original` and, when customized values exist, `customized` payload sets. Publisher field overrides are applied through a separate override map.

### 3.2 Existing copy payload names

| Payload key | Source |
|---|---|
| `copyBeforePrompt` | Derived Section 3 |
| `copyPrompt` | Derived Section 6 |
| `copyNegative` | Section 7 |
| `copyPromptNegative` | Main + Negative |
| `copyFullBody` | Sections 6 + 7 + 9 |
| `copyThumbPrompt` | Derived Section 10 |
| `copyThumbPromptProtected` | Thumbnail + source-image protection |
| `copyTitle` | Section 1 |
| `copyThumbAlt` | Section 4 |
| `copyBeforeAlt` / `copyAfterAlt` | Section 5 |
| `copyLabels` | Section 11 |
| `copyPermalink` | Section 12 |
| `copySearchDesc` | Section 13 |

### 3.3 v5.2 target payload additions

The Engine should keep original source payloads and add context-resolved outputs rather than overwriting raw prompt fields.

Suggested additions:
- `resolvedBeforePrompt`
- `resolvedMainPrompt`
- `resolvedNegativePrompt`
- `resolvedThumbnailPrompt`
- `resolvedCopyPrompt`
- `resolvedCopyNegative`
- `resolvedCopyAll`
- `defaultResolutionReport`
- `unresolvedTokens`
- `missingDefaults`
- `invalidMappings`
- `copyReady`

`copyReady` must be false if any required default is missing, mapping is invalid, parser failed, or unresolved declared token remains in the target text.

### 3.4 Full Body rule

Current Full Body is Sections 6 + 7 + 9; Section 3 is deliberately excluded. Preserve this unless the user separately approves a change.

The target Blogger public post should continue to expose:
- Main Prompt
- Negative Prompt
- How To Use

Before Image Prompt remains private/engine-side and must not be injected into the public body by accident.

---

## 4. Blogger Publisher Mapping — Engine UI to Blogger Compose View

### 4.1 Important clarification

The current Engine Blog Publisher is a field-preparation and clipboard workflow. The inspected source does not establish a direct Blogger API publishing integration. It presents Blogger field values and Copy buttons for manual use in Blogger Compose View.

### 4.2 Existing field mapping

| Blogger field | Engine source |
|---|---|
| Prompt Title | Section 1 |
| Thumbnail Alt | Section 4 |
| Before Alt | Section 5 |
| After Alt | Section 5 |
| Prompt + Negative + How To Use | Sections 6 + 7 + 9 |
| Labels | Section 11 |
| Permalink | Section 12 |
| Search Description | Section 13 |

### 4.3 Existing Publisher behavior

- Publisher metadata has separate category/label validation.
- Title, labels, permalink and search description can have manual overrides.
- The body row is an editable Publisher field, but the current mapping does not provide the same dedicated copy button as the metadata rows.
- Image role conflicts/reversed image assignments can block selected Publisher operations depending on configuration.
- Publisher copy buttons are handled through the delegated action router and `copyText()`.

### 4.4 v5.2 Blogger output contract

The Engine should export a Blogger-compatible structured metadata payload with:
- schema version
- template version
- prompt ID
- variable IDs and exact tokens
- variable types
- Before / After / Copy defaults
- applicability metadata
- optional legacy marker
- integrity/version marker

The exact storage mechanism in Blogger (hidden structured node or safe data attributes) must be selected after testing XML safety, Blogger Compose sanitization, DOM availability, and attribute-size limits. Do not commit to a single mechanism before those tests.

The visible Blogger body remains the existing public content. The private defaults metadata must not render as visible post text.

---

## 5. Blogger Theme — Card data ingestion

### 5.1 Existing card data flow

The Universal Card initialization parses the prompt textbox and stores parsed data on the card:
- `_parsedPrompt`
- `_parsedNegativePrompt`
- `_parsedHasNegative`
- `_parsedGuide`

It also caches:
- `data-cp-variables`
- `data-cp-main`
- `data-cp-negative`
- title and post URL metadata.

The Customize Prompt workflow can read the cached variable metadata, hidden guide data, DOM text, or fallback sources.

### 5.2 Current limitations

- Cached `data-cp-variables` contains the current Step 4 parser output, not the v5.2 three-default contract.
- `data-cp-main` and `data-cp-negative` store raw prompt text.
- `getCopyData()` returns raw parsed Main and Negative strings.
- No current `getCopyData()` default resolution is present.
- The current card's hidden metadata contract does not include Before/After/Copy defaults.

### 5.3 Target ingestion flow

`Blogger post body`
→ Universal Card initialization
→ extract visible public Main/Negative/How-To
→ read private structured defaults metadata
→ validate schema and prompt identity
→ normalize into one in-memory prompt object
→ shared Copy Resolver
→ copy only when validation PASS.

If metadata is absent:
- New v5.2 posts: BLOCK direct copy and show a clear migration/data error.
- Legacy posts: use an explicitly approved legacy policy; do not silently invent defaults or use the first Step 4 option as a substitute.
- Legacy migration is staged through the Engine, with preview and approval.

---

## 6. Complete Blogger Copy Paths Inventory

### 6.1 Universal Card dropdown

| User action | Current function | Current source | Target resolver context |
|---|---|---|---|
| Copy Prompt | `copyPromptOnly(btn)` | `getCopyData(card).prompt` → `_parsedPrompt` | `copy` / `COPY_DEFAULT` |
| Copy Negative Prompt | `copyNegativePrompt(btn)` | `getCopyData(card).negative` → `_parsedNegativePrompt` | `negative-copy` / applicable defaults |
| Copy All Prompt | `copyAllPrompt(btn)` | Main + Negative concatenation | `copy-all` / resolve both and validate all |
| Open dropdown | `toggleCopyDropdown()` and card menu integration | Dropdown DOM and active card | Preserve; no resolver needed until copy action |

### 6.2 Customize Prompt popup

| User action | Current function | Current behavior | Target behavior |
|---|---|---|---|
| Open popup | `openCustomizePromptPopup()` | Extracts main/negative/variables from active card | Also load and validate v5.2 defaults |
| Parse Step 4 | `cpParseStep4()` / unified Step 4 helpers | Extracts variable names and options | Keep for variable names/options; cross-check with Section 14 |
| Fill All Defaults | `quickFillAllVars()` | Selects first option in each list | Load context-appropriate AI-recommended defaults |
| Manual selection | variable select/input handlers | Stores selection by variable name | Store as working value/manual override, separate from immutable defaults |
| Reset | `resetCustomizePrompt()` | Existing reset workflow | Restore original defaults and clear manual overrides |
| Copy Main | `copyCustomizedPrompt('main')` | Replaces selected values, strips leftover bracket tokens | Resolve and BLOCK on missing/invalid defaults or unresolved tokens |
| Copy Negative | `copyCustomizedPrompt('negative')` | Copies raw negative text; skips missing-variable confirmation | Resolve Negative Prompt defaults and BLOCK when required |
| Copy All | `copyCustomizedPrompt('all')` | Main + raw Negative; may allow confirmation | Resolve all applicable contexts and BLOCK if any required value is missing |

### 6.3 Other integrations to audit in runtime

- Hero prompt preview and copy controls.
- Any copy dropdown generated by Universal Card v2.x.
- Any quick-copy icon or post-level copy control.
- Keyboard-triggered copy controls.
- Copy actions in related/recommended cards.
- Fallback paths when the card is not found and the active post is resolved from the DOM.

All these must route through the same conceptual resolver. No parallel copy implementation may bypass validation.

### 6.4 Clipboard success correctness

The current Universal Card handlers call `navigator.clipboard.writeText()` and then immediately show “Copied!” feedback without awaiting the Promise. The target implementation must only show success and increment copy counters after the clipboard operation succeeds. A failure must show failure feedback and must not increment the successful-copy counter.

---

## 7. Shared Resolver — Target architecture

All copy operations must call one shared resolver. Suggested contract:

```js
resolvePromptCopy({
  promptId,
  action: "copy-main",
  context: "copy",
  source: "universal-card",
  workingValues: {},
  manualOverrides: {}
});
```

Suggested result:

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

A successful result should return resolved text and an empty issue list. Clipboard access must only be attempted for `status: "ready"`.

### 7.1 Required state separation

- `original_defaults`: immutable values supplied by the template.
- `working_values`: values currently shown in Customize Prompt.
- `manual_overrides`: user-entered values, stored separately.
- `resolved_copy_values`: derived, action-specific final strings.

Reset clears manual overrides and restores working values from original defaults. It must never delete or mutate original defaults.

### 7.2 Resolution priority

The locked rules establish:
- Direct Copy uses `COPY_DEFAULT`.
- Customize Prompt exposes variable names and lets users edit values.
- Fill All Defaults loads the recommended values for the active context.
- Missing required default = BLOCK.
- No fallback to the first Step 4 option.
- Manual values remain separate from original defaults.

Final priority for a customized copy should be explicitly frozen in the Data Contract. Recommended order:
1. Explicit user manual override (only when user copies from Customize workflow).
2. Current working value.
3. Context-specific author default.
4. Otherwise BLOCK.

For public direct-copy buttons, use `COPY_DEFAULT` only; do not use a browser's prior local customization.

---

## 8. Target end-to-end data flow

`Template v5.2`
→ Parser (14 sections)
→ Step 4 + Section 14 cross-validation
→ normalized variable registry
→ context-specific default resolution
→ Engine Preview / Validation
→ Blogger Publisher output
→ Blogger private metadata + public body
→ Universal Card ingestion
→ shared resolver
→ validation gate
→ clipboard write
→ success feedback/counter only after confirmed success.

---

## 9. Phase 0.2 Acceptance / Test Matrix

| Test ID | Scenario | Expected result |
|---|---|---|
| P-01 | 9-section legacy file | Imports with legacy tier; no invented Section 14 |
| P-02 | 13-section v5.0 file | Imports with existing mapping |
| P-03 | v5.2 file with valid Section 14 | Parses all 14 sections |
| P-04 | Section 14 missing | New v5.2 validation BLOCK |
| P-05 | Step 4 variable missing in Section 14 | BLOCK |
| P-06 | Section 14 entry not declared in Step 4 | BLOCK |
| P-07 | Missing `COPY_DEFAULT` | Direct Copy BLOCK |
| P-08 | Missing `BEFORE_DEFAULT` | Before-context operation BLOCK |
| P-09 | Missing `AFTER_DEFAULT` | After/thumbnail-context operation BLOCK where applicable |
| P-10 | Negative prompt has declared token | Resolver substitutes correct default or BLOCK |
| P-11 | Manual override entered | Original default unchanged |
| P-12 | Reset | Manual override cleared; original default restored |
| P-13 | Main copy | Uses COPY_DEFAULT |
| P-14 | Negative copy | Resolves negative variables and validates |
| P-15 | Copy All | Both sections resolved; one missing required value blocks all |
| P-16 | Placeholder remains after resolution | BLOCK; no placeholder stripping |
| P-17 | Clipboard API rejects | Failure feedback; no success counter increment |
| P-18 | Blogger metadata malformed | BLOCK with actionable error |
| P-19 | Legacy post without metadata | Legacy migration/policy path; no fabricated defaults |
| P-20 | XML escaped metadata | Theme remains valid XML and Blogger accepts upload |
| P-21 | Engine Publisher Full Body | Sections 6+7+9 only; Section 3 remains excluded |
| P-22 | 50 prompt stress test | All prompts parse, map, validate, export with no unresolved tokens |

---

## 10. Phase 0.2 Findings / Open Decisions

### Confirmed source-level findings
1. Engine canonical parser is 13-section.
2. Engine's current `applyValues()` does not replace Negative Prompt tokens.
3. Engine Publisher is a clipboard-based field-preparation workflow, not proven direct Blogger API publishing.
4. Blogger direct copy reads raw parsed prompt fields.
5. Blogger Quick Fill chooses the first Step 4 option.
6. Customize copy strips unresolved bracket placeholders and can ask “Copy anyway?”.
7. Current Blogger cached metadata contains Step 4 variables and raw Main/Negative strings, not Section 14 defaults.
8. Engine built-in template v5.1 and external template v5.0 are divergent.

### Decisions to freeze in Data Contract before Phase 1
- Exact Section 14 grammar and delimiters.
- Stable `variable_id` generation and identity policy.
- Required vs optional vs not-applicable default semantics.
- Negative Prompt token declaration and occurrence rules.
- How `COPY_DEFAULT` interacts with variables that appear only in Before or Thumbnail.
- How public direct-copy output is constructed when the prompt includes multiple context-specific variable values.
- Blogger metadata storage mechanism and size constraints.
- Legacy direct-copy policy before a post has been migrated.
- Whether customized manual values persist across page reloads and, if so, where and for how long.

**No code changes or Arena/Codex implementation prompts are authorized by this mapping.**
