# Current vs Target Gap Analysis
## MGS Intelligent Prompt System v1.0 — Phase 0

### Target architecture already locked by user
- Template v5.2 with 14 sections.
- Hybrid variables: Prompt-Specific, Reusable, Conditional.
- Adaptive camera/lens choices.
- Section 14 Recommended Variable Defaults:
  - `BEFORE_DEFAULT`
  - `AFTER_DEFAULT`
  - `COPY_DEFAULT`
- Engine v2.5.6 target.
- Blogger Theme revision target.
- Direct Copy uses `COPY_DEFAULT`.
- Missing Default = BLOCK.
- Manual Values are separate from Original Defaults.
- Legacy posts are migrated through staged Engine workflow.
- Existing Universal Card workflow and familiar UI are preserved unless a necessary enhancement is explained first.

### Gap matrix

| Capability | Current source | Target state | Required work |
|---|---|---|---|
| Template structure | 13 sections | 14 sections | Add Section 14 with strict grammar |
| Variable declaration | Section 9 Step 4 | Hybrid typed variables + Step 4 compatibility | Define canonical variable IDs/names and types |
| Before defaults | Not explicit | `BEFORE_DEFAULT` | Add schema and validation |
| After defaults | Not explicit | `AFTER_DEFAULT` | Add schema and validation |
| Copy defaults | Not explicit | `COPY_DEFAULT` | Add schema and validation |
| Direct Copy Prompt | Raw parsed prompt | Resolve `COPY_DEFAULT` | Add shared resolver |
| Copy Negative Prompt | Raw negative prompt | Resolve relevant defaults; block unresolved | Add negative resolver |
| Copy All Prompt | Concatenates raw strings | Resolve all public sections | Use same validation pipeline |
| Customize Prompt | Step 4 option selection | Show variable names; recommended defaults prefilled; manual edit | Extend state model |
| Fill All Defaults | Current quick-fill chooses first option | Apply dedicated recommended defaults | Replace first-option assumption |
| Reset | Clears user selections | Restore original defaults, not erase original values | Define reset semantics |
| Missing values | Strip placeholders / allow confirmation | BLOCK copy | Hard validation before clipboard |
| Parser | 9-section legacy + 13-section canonical | 9/13 legacy + 14-section current | Extend parser without regression |
| Template download | Embedded v5.1 | v5.2 canonical | Synchronize embedded and standalone source |
| Category mapping | Engine has Blogger taxonomy whitelist | Explicit template-category to Blogger taxonomy mapping | Keep levels distinct |
| Legacy migration | Legacy parser support | Preview/approve/export/update in stages | Migration tooling and reports |
| Manual override | Selection state only | Separate immutable original and user override | Explicit data contract |
| Runtime assurance | Source inspection only | Browser and Blogger end-to-end PASS | Define and execute tests |

### Important version mismatch
The standalone file supplied is `Template v5.0.md`. The Engine's built-in Download Template content is titled v5.1. The two must not be treated as identical. The embedded v5.1 includes a taxonomy mapping caution and no-year rules, while the external v5.0 includes `2026-tutorial` in secondary labels.

### Target data model direction
The locked architecture calls for each variable to carry:
- `name`
- `type`
- `before_default`
- `after_default`
- `copy_default`

The final Data Contract must additionally settle:
- stable `variable_id`
- exact placeholder token
- section usage / occurrence map
- conditional applicability
- whether a default is intentionally not applicable versus missing
- schema/template version
- validation issue codes
- manual override storage scope
- safe serialization into Blogger post markup/data attributes

Do not implement until these are resolved in the Data Contract.
