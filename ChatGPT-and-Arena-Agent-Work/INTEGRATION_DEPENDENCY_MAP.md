# Integration Dependency Map
## MGS Intelligent Prompt System v1.0 — Phase 0

### 1. Main data flow

`Template v5.2` → `Engine v2.5.6` → `Blogger post / Universal Card` → `Copy Resolver / Customize Prompt`

### 2. Template dependencies
- Section headings 1–13 must remain parser-compatible.
- Section 14 must define defaults for variables declared in Section 9 Step 4.
- Every declared variable must map to exact case-sensitive placeholder tokens.
- The three defaults must be validated independently.
- Conditional variables need explicit applicability rules; an intentionally inapplicable value must not be confused with an accidentally missing value.
- SEO fields, labels, image role naming, and Full Body output must retain their established mapping unless explicitly revised.

### 3. Engine dependencies
- Parser → Section 14 parser → Data Contract normalizer.
- Step 4 extraction → variable registry → Section 14 cross-check.
- Validation Center → required default checks → unresolved-token scan.
- Customize preview → Before / Main / Negative / Thumbnail views.
- Exporters → Blogger-safe metadata serialization.
- Legacy import → migration preview → approval → export.
- Built-in Download Template must be generated from the same canonical v5.2 source as the standalone template.

### 4. Blogger dependencies
- Universal Card parser currently populates `_parsedPrompt`, `_parsedNegativePrompt`, and related card fields.
- `getCopyData()` feeds the copy dropdown handlers.
- Hero prompt/negative preview uses the same copy data pathway.
- Customize Prompt extracts Step 4 options and builds variable controls.
- `quickFillAllVars()` currently selects the first available option.
- `copyCustomizedPrompt()` currently strips leftover bracket tokens and may allow “Copy anyway?”.
- Copy counters, feedback, dropdown close/restore behavior, popup open/close behavior, and card resolution must remain intact.

### 5. Required shared service boundary
A single conceptual resolver should be used by:
- Universal Card Copy Prompt
- Universal Card Copy Negative Prompt
- Universal Card Copy All
- Hero Copy Main
- Hero Copy Negative
- Hero Copy Both
- Customize Prompt copy actions

Each call must specify its context (before/main/negative/thumbnail/copy) and receive:
- resolved text
- missing defaults
- unresolved tokens
- invalid mappings
- validation status

Clipboard write must only occur when validation status is PASS.

### 6. State separation
The implementation must not merge these values:
1. `original_defaults` — immutable template/author-provided defaults.
2. `working_values` — current active values in the UI.
3. `manual_overrides` — explicit user edits.
4. `resolved_copy_values` — computed output for a specific copy context.

Reset must restore the original defaults and clear manual overrides without deleting the source defaults.

### 7. Release order
1. Freeze source baselines.
2. Finalize Data Contract.
3. Build and validate Template v5.2.
4. Pilot with five Wedding Edit prompts.
5. Update Engine parser, validation, UI, and exporters.
6. Integrate Blogger metadata and resolver.
7. Run end-to-end tests.
8. Stress test 50 prompts.
9. Migrate legacy posts in approved batches.
10. Release only after acceptance criteria pass.
