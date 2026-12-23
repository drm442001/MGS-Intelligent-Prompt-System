# Risk & Regression Register
## MGS Intelligent Prompt System v1.0 — Phase 0

| Risk ID | Risk | Impact | Required mitigation / test |
|---|---|---|---|
| R-01 | Direct copy continues to expose raw placeholders | Visitors paste incomplete prompts; trust damage | Test every copy entry point with unresolved tokens |
| R-02 | Missing default silently falls back to first Step 4 option | Wrong values may be copied | Assert no fallback; missing means BLOCK |
| R-03 | Manual edit overwrites original default | User cannot restore author recommendation | Separate immutable defaults and override state |
| R-04 | Section 14 parser misreads nested headings or separators | Prompt data corruption | Parser fixtures, malformed input tests, 50-prompt regression |
| R-05 | 9-section and 13-section libraries regress | Existing libraries stop importing | Legacy fixture suite; compare exports before/after |
| R-06 | Engine embedded template diverges from standalone v5.2 | Different generation instructions depending on download route | One canonical template source and parity test |
| R-07 | Template categories are mistaken for Blogger top-level categories | Wrong labels and failed validation | Explicit mapping table and validation by taxonomy level |
| R-08 | Blogger XML escaping breaks embedded JSON/metadata | Theme upload/runtime failure | XML parse validation and Blogger theme test upload |
| R-09 | Copy resolver updates one button but misses hero or alternate copy path | Some buttons still leak unresolved placeholders | Inventory and test all copy routes |
| R-10 | Customize UI redesign disrupts familiar workflow | User confusion / UI regression | Preserve layout and button placement; screenshot comparisons |
| R-11 | Legacy migration overwrites published posts prematurely | Production content loss | Backup, preview, user approval, staged migration |
| R-12 | Async clipboard failure is reported as success | False copy feedback | Await clipboard result and only show success after success |
| R-13 | Placeholder scan treats legitimate bracket text as a variable | False BLOCK | Use declared variable registry plus strict unresolved-token rules |
| R-14 | Conditional variables are incorrectly treated as missing | False validation failures | Explicit applicability metadata and conditional tests |
| R-15 | Runtime drag-and-drop differs from source expectations | Import workflow remains broken | Browser test with one file, multiple files, invalid file, repeated drop |

### Mandatory regression suites
- Parser: legacy 9-section, 13-section, new 14-section.
- Variables: exact case, duplicate name, same name/different meaning, orphan, malformed declaration, conditional variable.
- Defaults: Before, After, Copy each populated/missing/empty/invalid.
- Copy: Prompt, Negative, All, Hero Main, Hero Negative, Hero Both, Customize copy.
- Manual override: edit, clear, reset, reload behavior as specified.
- Migration: preview, approve, export, rollback.
- UI: desktop/mobile, keyboard, popup, dropdown, counters, feedback, responsive overflow.
- Blogger: XML well-formedness, upload acceptance, post rendering, live copy test.

**Release gate:** No production deployment while any critical copy-safety test, XML validation, or legacy regression test is failing.
