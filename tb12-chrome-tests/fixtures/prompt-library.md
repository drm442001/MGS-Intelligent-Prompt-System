# Contract fixture

## Prompt #1

**1 · POST TITLE**
Contract test prompt
**2 · INTRODUCTION**
A test introduction with sufficient details for a structured prompt fixture.
**3 · BEFORE IMAGE PROMPT**
Raw [SUBJECT] image in [STYLE] style, [HAIR] hair.
**4 · ALT TEXT - THUMBNAIL IMAGE**
Before and after prompt thumbnail alt text for sample image
**5 · ALT TEXT - BEFORE / AFTER IMAGES**
Before Image Alt: Raw portrait with lighting
After Image Alt: Finished portrait with balanced lighting
**6 · PROMPT**
Retouch [SUBJECT] using [STYLE] and retain authentic skin texture.
**7 · NEGATIVE PROMPT**
Avoid [AVOID], plastic surfaces, loss of texture, distorted facial features, excessive blur, artificial colors, watermarks, and unwanted artifacts.
**8 · COMPATIBLE AI TOOLS**
ChatGPT Images — Suitable; tested
**9 · HOW TO USE THIS PROMPT**
Step 1: Upload source.
Step 2: Set edit strength low.
Step 3: Review result.
Step 4: Customize these variables:
-> [SUBJECT] = portrait / product
-> [STYLE] = textured / smooth
-> [HAIR] = long / short
-> [AVOID] = waxy skin / plastic texture
Step 5: Compare results.
Step 6: Refine.
**10 · THUMBNAIL IMAGE GENERATOR PROMPT**
LIBRARY S10 TEXT.
**11 · LABELS (SEO)**
Photo Editing, Photo Retouch
**12 · PERMALINK**
contract-test-prompt
**13 · SEARCH DESCRIPTION**
A sample description for testing shared resolver functionality with variable defaults and compatibility workflows.
**14 · RECOMMENDED VARIABLE DEFAULTS**
-> [SUBJECT] | Reusable | applies: all | before: portrait | after: portrait | copy: product
-> [STYLE] | Prompt-Specific | applies: before, prompt | before: textured | after: smooth | copy: textured
-> [HAIR] | Conditional | applies: before | when: [STYLE] = textured | before: long | after: short | copy: long
-> [AVOID] | Reusable | applies: negative | before: waxy skin | after: waxy skin | copy: waxy skin
