# In-app browser verification

The rebuilt preview was visited in the in-app browser at 127.0.0.1:18769. Each chapter was checked for a level-one heading, bookmark and reading-mode controls, and visible raw parenthesized or bracketed LaTeX delimiters in the accessibility snapshot. All 42 passed these checks. The long grammar page exceeds the accessibility snapshot’s output limit, so its 300 answer disclosures were additionally checked individually in Chromium.

The final in-app sweep revisited all 48 routes, including the six main views below, and checked for headings and raw math delimiters in accessibility snapshots. The reported perimeter section and a restored PDF-only page were also inspected visually. Automated Chromium checks cover the larger viewport and interaction matrices in [QA.md](QA.md).

| Main view | Heading present | Raw delimiters found |
| --- | --- | ---: |
| `/` | Yes | 0 |
| `/library/` | Yes | 0 |
| `/exams/` | Yes | 0 |
| `/appearance/` | Yes | 0 |
| `/offline/` | Yes | 0 |
| `/studio/` | Yes | 0 |

| Chapter route | Heading | Bookmark | Reading mode | Raw delimiters found |
| --- | --- | --- | --- | ---: |
| `/chapter/data-literacy-one-page-review/` | Yes | Yes | Yes | 0 |
| `/chapter/english-grammar-300-practice/` | Yes | Yes | Yes | 0 |
| `/chapter/generative-ai-one-page-review/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-ai-unit-2-data-literacy-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-ai-unit-4-generative-ai-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-ai-unit-5-green-skills-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-article-writing-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-beehive-a-legend-of-the-northland-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-beehive-my-childhood-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-beehive-reach-for-the-top-santosh-yadav-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-grammar-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-kaveri-the-last-leaf-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-moments-the-last-leaf-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-english-reading-comprehension-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-geograph-shaping-of-the-earth-s-surface-grid/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-geography-atmosphere-and-climate-grid/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-geography-atmosphere-and-climate-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-geography-shaping-of-the-earths-surface-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-history-state-and-society-up-to-1000-ce-grid/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-history-state-and-society-up-to-1000-ce-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-mathematics-consolidated-formula-sheet/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-ch11-surface-areas-and-volumes-old-curriculum-exam-sheet/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-ch5-im-up-and-down-round-and-round-exam-sheet/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-ch7-the-mathematics-of-maybe-probability-exam-sheet/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-ch8-predicting-what-comes-next-sequences-progressions-exam-sheet/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-formulas-only/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-maths-formulas-with-diagrams/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-ch5-mixtures-separation-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-ch5-mixtures-separation-quick-revision/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-force-and-laws-of-motion-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-force-and-laws-of-motion-quick-revision/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-plant-kingdom-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-plant-kingdom-quick-revision/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-reproduction-how-life-continues-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-reproduction-how-life-continues-quick-revision/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-simple-machines-notes/` | Yes | Yes | Yes | 0 |
| `/chapter/grade-9-science-simple-machines-quick-revision/` | Yes | Yes | Yes | 0 |
| `/chapter/green-skills-one-page-review/` | Yes | Yes | Yes | 0 |
| `/chapter/mixtures-mindmap/` | Yes | Yes | Yes | 0 |
| `/chapter/reported-speech-flashcards/` | Yes | Yes | Yes | 0 |
| `/chapter/sst-consolidated-map-points/` | Yes | Yes | Yes | 0 |

## Main views

| View | Observed heading |
| --- | --- |
| / | THE GRID STUDY LIBRARY |
| /library/ | Study Library |
| /exams/ | Exam lists |
| /appearance/ | Appearance Studio |
| /offline/ | Offline library |
| /studio/ | Homepage editor |
| /404.html | This resource could not be found. |

## Interaction checks

In-app interactions included search results and Unicode empty results, subject and saved filters, clearing filters, reading mode, bookmarking, export disclosure, answer disclosure, official and personal exam lists, chapter selection, deletion confirmation and cancellation, creating and deleting a custom theme, typeface changes reflected in the reader, homepage draft reset, and offline download and removal. The local preview used disposable browser state.

The separate Chromium interaction suite checks keyboard behavior, all 314 practice disclosures, offline recovery and exports. The route matrix records console, network, accessibility, overflow, math and layout measurements. These measurements cover the specified test environments.
