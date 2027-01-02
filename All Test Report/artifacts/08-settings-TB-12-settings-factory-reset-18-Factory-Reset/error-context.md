# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 08-settings.spec.js >> TB-12 settings + factory reset >> 18. Factory Reset
- Location: tests\08-settings.spec.js:68:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 1
Received: 0.95
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - heading "Prompt Library Engine v2.5.6 Enterprise Production" [level=1] [ref=e4]
      - paragraph [ref=e5]: Upload any prompt-library .md file → customize, generate images, publish to Blogger.
      - generic [ref=e6]:
        - generic [ref=e7]: Engine v2.5.6
        - generic [ref=e8]: Libraries 1
        - generic [ref=e9]: Prompts 1
        - generic [ref=e10]: Validation 1 error / 0 warning
        - generic [ref=e11]: Storage on
    - generic [ref=e12]:
      - generic [ref=e13]: Contract test prompt
      - tablist "Engine workspaces" [ref=e14]:
        - tab "Prompt Library 1" [ref=e15] [cursor=pointer]:
          - text: Prompt Library
          - generic [ref=e16]: "1"
        - tab "Image Studio 1" [ref=e17] [cursor=pointer]:
          - text: Image Studio
          - generic [ref=e18]: "1"
        - tab "Blog Publisher 1" [selected] [ref=e19] [cursor=pointer]:
          - text: Blog Publisher
          - generic [ref=e20]: "1"
      - generic "Prompt navigation" [ref=e21]:
        - generic [ref=e22]: Selected prompt
        - combobox "Select the active prompt" [ref=e23]:
          - option "#1 · Contract test prompt" [selected]
        - button "Previous prompt" [disabled] [ref=e24] [cursor=pointer]: ← Previous
        - button "Next prompt" [disabled] [ref=e25] [cursor=pointer]: Next →
    - status [ref=e26]: Loaded tb12-chrome-fixture · 1 prompts · 14-section Template with 1 error(s) in the Validation tab data panel. Missing source sections are shown as MISSING, never invented.
    - tabpanel "Blog Publisher 1" [ref=e27]:
      - generic [ref=e28]:
        - generic [ref=e29]:
          - heading "Blogger field mapping" [level=3] [ref=e30]
          - generic [ref=e31]:
            - generic [ref=e32]:
              - generic [ref=e33]:
                - generic [ref=e34]:
                  - generic [ref=e35]: Prompt Title
                  - generic [ref=e36]: Section 1
                - button "Copy Title" [ref=e38] [cursor=pointer]
              - textbox "Prompt Title for Blogger" [ref=e39]: Contract test prompt
            - generic [ref=e40]:
              - generic [ref=e41]:
                - generic [ref=e42]:
                  - generic [ref=e43]:
                    - heading "Thumbnail Alt" [level=4] [ref=e44]
                    - generic [ref=e45]: Section 4
                  - button "Copy Thumbnail Alt" [ref=e47] [cursor=pointer]
                - textbox "Thumbnail Alt for Blogger" [ref=e48]: Before and after prompt thumbnail alt text for sample image
              - generic [ref=e49]:
                - generic [ref=e50]:
                  - generic [ref=e51]:
                    - heading "Before Alt" [level=4] [ref=e52]
                    - generic [ref=e53]: Section 5
                  - button "Copy Before Alt" [ref=e55] [cursor=pointer]
                - textbox "Before Alt for Blogger" [ref=e56]: Raw portrait with lighting
              - generic [ref=e57]:
                - generic [ref=e58]:
                  - generic [ref=e59]:
                    - heading "After Alt" [level=4] [ref=e60]
                    - generic [ref=e61]: Section 5
                  - button "Copy After Alt" [ref=e63] [cursor=pointer]
                - textbox "After Alt for Blogger" [ref=e64]: Finished portrait with balanced lighting
            - generic [ref=e65]:
              - generic [ref=e66]:
                - generic [ref=e67]:
                  - generic [ref=e68]: Prompt + Negative + How To Use
                  - generic [ref=e69]: Sections 6 + 7 + 9
                - button "Copy Full Body" [ref=e71] [cursor=pointer]
              - textbox "Prompt + Negative + How To Use for Blogger" [ref=e72]: "PROMPT: Retouch product using textured and retain authentic skin texture. NEGATIVE PROMPT: Avoid waxy skin, plastic surfaces, loss of texture, distorted facial features, excessive blur, artificial colors, watermarks, and unwanted artifacts. HOW TO USE THIS PROMPT: Step 1: Upload source. Step 2: Set edit strength low. Step 3: Review result. Step 4: Customize these variables: -> [SUBJECT] = portrait / product -> [STYLE] = textured / smooth -> [HAIR] = long / short -> [AVOID] = waxy skin / plastic texture Step 5: Compare results. Step 6: Refine."
            - generic [ref=e73]:
              - generic [ref=e74]:
                - generic [ref=e76]:
                  - heading "Category" [level=4] [ref=e77]
                  - generic [ref=e78]: MGS whitelist · required
                - combobox "MGS category" [required] [ref=e79]:
                  - option "Select an approved category" [selected]
                  - option "Photo Editing"
                  - option "AI Prompt"
                  - option "Motion Graphics"
                  - option "Invitation"
                  - option "Video FX"
                  - option "Background"
                  - option "Text Effect"
                - generic [ref=e80]: "Approved submenu labels: Select a category to see its labels."
              - generic [ref=e81]:
                - generic [ref=e82]:
                  - generic [ref=e83]:
                    - heading "Labels" [level=4] [ref=e84]
                    - generic [ref=e85]: Section 11
                  - button "Copy Labels" [ref=e87] [cursor=pointer]
                - textbox "Labels for Blogger" [ref=e88]: Photo Editing, Photo Retouch
              - generic [ref=e89]:
                - generic [ref=e90]:
                  - generic [ref=e91]:
                    - heading "Permalink" [level=4] [ref=e92]
                    - generic [ref=e93]: Section 12
                  - button "Copy Permalink" [ref=e95] [cursor=pointer]
                - textbox "Permalink for Blogger" [ref=e96]: contract-test-prompt
              - generic [ref=e97]:
                - generic [ref=e98]:
                  - generic [ref=e99]:
                    - heading "Search Description" [level=4] [ref=e100]
                    - generic [ref=e101]: Section 13
                  - button "Copy Search Description" [ref=e103] [cursor=pointer]
                - textbox "Search Description for Blogger" [ref=e104]: A sample description for testing shared resolver functionality with variable defaults and compatibility workflows.
        - generic [ref=e105]:
          - heading "Shared Data Contract v1.0 · private variable defaults" [level=3] [ref=e106]
          - paragraph [ref=e107]: Copy this XML-safe metadata element into the Blogger HTML body. It is hidden from readers; Sections 3 and 14 are not included in the public prompt body.
          - textbox "Blogger private Section 14 metadata" [ref=e108]: "<div class=\"mgs-prompt-contract\" hidden data-contract=\"{\"version\":\"1.0\",\"variables\":[{\"name\":\"SUBJECT\",\"type\":\"Reusable\",\"applies\":[\"all\"],\"when\":\"\",\"before\":\"portrait\",\"after\":\"portrait\",\"copy\":\"product\",\"options\":[\"portrait\",\"product\"]},{\"name\":\"STYLE\",\"type\":\"Prompt-Specific\",\"applies\":[\"before\",\"prompt\"],\"when\":\"\",\"before\":\"textured\",\"after\":\"smooth\",\"copy\":\"textured\",\"options\":[\"textured\",\"smooth\"]},{\"name\":\"HAIR\",\"type\":\"Conditional\",\"applies\":[\"before\"],\"when\":\"[STYLE] = textured\",\"before\":\"long\",\"after\":\"short\",\"copy\":\"long\",\"options\":[\"long\",\"short\"]},{\"name\":\"AVOID\",\"type\":\"Reusable\",\"applies\":[\"negative\"],\"when\":\"\",\"before\":\"waxy skin\",\"after\":\"waxy skin\",\"copy\":\"waxy skin\",\"options\":[\"waxy skin\",\"plastic texture\"]}]}\"></div>"
          - button "Copy Blogger Metadata" [ref=e109] [cursor=pointer]
        - status [ref=e110]: Metadata needs attention:Choose one of the seven approved MGS categories.
        - group [ref=e111]:
          - generic "Validation Center ERROR / WARNING / INFO 1 error · 0 warning · 4 info" [ref=e112] [cursor=pointer]:
            - generic [ref=e113]:
              - text: Validation Center
              - emphasis [ref=e114]: ERROR / WARNING / INFO
            - generic [ref=e115]: 1 error · 0 warning · 4 info
        - generic [ref=e116]:
          - generic [ref=e117]: Publish checklist
          - list [ref=e119]:
            - listitem [ref=e120]: • ✓ Title present
            - listitem [ref=e121]: • ✓ Full Body = S6+S7+S9
            - listitem [ref=e122]: • ✓ Section 3 excluded from body
            - listitem [ref=e123]: • ✓ Thumbnail alt ready
            - listitem [ref=e124]: • ✓ Before/After alt ready
            - listitem [ref=e125]: • ✓ Labels ≤ 5
            - listitem [ref=e126]: • ✓ Permalink format
            - listitem [ref=e127]: • ✗ Search 120–150
            - listitem [ref=e128]: • ✗ Image pair verified
            - listitem [ref=e129]: • ✗ Errors clear
      - generic [ref=e130]:
        - generic [ref=e131]: MGS Settings (F8)
        - generic [ref=e132]:
          - button "Export settings JSON" [ref=e133] [cursor=pointer]
          - button "Import settings JSON" [ref=e134] [cursor=pointer]
          - button "Export configured engine HTML" [ref=e135] [cursor=pointer]
        - generic [ref=e136]:
          - generic [ref=e137]: Factory Reset removes all logos (IndexedDB), thumbnails and brand settings, and restores Factory Defaults. Continue?
          - generic [ref=e138]:
            - button "Yes — Factory Reset" [active] [ref=e139] [cursor=pointer]
            - button "Cancel" [ref=e140] [cursor=pointer]
    - paragraph [ref=e141]: Prompt Library Engine v2.5.6 Enterprise Production · every button copies exactly the value shown in its section.
  - status: "MGS: Factory Reset complete — Factory Defaults restored."
  - button "Choose File"
  - button "Choose File"
```