# GRID quality coverage

## Page matrix

Each page is checked at 1440, 1024, 778, 390 and 320 pixels in light and dark schemes. Results include HTTP status, console and request errors, accessibility checks, document overflow, math errors, CSP events and layout shifts. Raw results are in [route-qa.json](route-qa.json).

| Route | Runs | Passing |
| --- | ---: | ---: |
| `/` | 10 | 10 |
| `/library/` | 10 | 10 |
| `/exams/` | 10 | 10 |
| `/appearance/` | 10 | 10 |
| `/offline/` | 10 | 10 |
| `/studio/` | 10 | 10 |
| `/chapter/data-literacy-one-page-review/` | 10 | 10 |
| `/chapter/english-grammar-300-practice/` | 10 | 10 |
| `/chapter/generative-ai-one-page-review/` | 10 | 10 |
| `/chapter/grade-9-ai-unit-2-data-literacy-notes/` | 10 | 10 |
| `/chapter/grade-9-ai-unit-4-generative-ai-notes/` | 10 | 10 |
| `/chapter/grade-9-ai-unit-5-green-skills-notes/` | 10 | 10 |
| `/chapter/grade-9-english-article-writing-notes/` | 10 | 10 |
| `/chapter/grade-9-english-beehive-a-legend-of-the-northland-notes/` | 10 | 10 |
| `/chapter/grade-9-english-beehive-my-childhood-notes/` | 10 | 10 |
| `/chapter/grade-9-english-beehive-reach-for-the-top-santosh-yadav-notes/` | 10 | 10 |
| `/chapter/grade-9-english-grammar-notes/` | 10 | 10 |
| `/chapter/grade-9-english-kaveri-the-last-leaf-notes/` | 10 | 10 |
| `/chapter/grade-9-english-moments-the-last-leaf-notes/` | 10 | 10 |
| `/chapter/grade-9-english-reading-comprehension-notes/` | 10 | 10 |
| `/chapter/grade-9-geograph-shaping-of-the-earth-s-surface-grid/` | 10 | 10 |
| `/chapter/grade-9-geography-atmosphere-and-climate-grid/` | 10 | 10 |
| `/chapter/grade-9-geography-atmosphere-and-climate-notes/` | 10 | 10 |
| `/chapter/grade-9-geography-shaping-of-the-earths-surface-notes/` | 10 | 10 |
| `/chapter/grade-9-history-state-and-society-up-to-1000-ce-grid/` | 10 | 10 |
| `/chapter/grade-9-history-state-and-society-up-to-1000-ce-notes/` | 10 | 10 |
| `/chapter/grade-9-mathematics-consolidated-formula-sheet/` | 10 | 10 |
| `/chapter/grade-9-maths-ch11-surface-areas-and-volumes-old-curriculum-exam-sheet/` | 10 | 10 |
| `/chapter/grade-9-maths-ch5-im-up-and-down-round-and-round-exam-sheet/` | 10 | 10 |
| `/chapter/grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet/` | 10 | 10 |
| `/chapter/grade-9-maths-ch7-the-mathematics-of-maybe-probability-exam-sheet/` | 10 | 10 |
| `/chapter/grade-9-maths-ch8-predicting-what-comes-next-sequences-progressions-exam-sheet/` | 10 | 10 |
| `/chapter/grade-9-maths-formulas-only/` | 10 | 10 |
| `/chapter/grade-9-maths-formulas-with-diagrams/` | 10 | 10 |
| `/chapter/grade-9-science-ch5-mixtures-separation-notes/` | 10 | 10 |
| `/chapter/grade-9-science-ch5-mixtures-separation-quick-revision/` | 10 | 10 |
| `/chapter/grade-9-science-force-and-laws-of-motion-notes/` | 10 | 10 |
| `/chapter/grade-9-science-force-and-laws-of-motion-quick-revision/` | 10 | 10 |
| `/chapter/grade-9-science-plant-kingdom-notes/` | 10 | 10 |
| `/chapter/grade-9-science-plant-kingdom-quick-revision/` | 10 | 10 |
| `/chapter/grade-9-science-reproduction-how-life-continues-notes/` | 10 | 10 |
| `/chapter/grade-9-science-reproduction-how-life-continues-quick-revision/` | 10 | 10 |
| `/chapter/grade-9-science-simple-machines-notes/` | 10 | 10 |
| `/chapter/grade-9-science-simple-machines-quick-revision/` | 10 | 10 |
| `/chapter/green-skills-one-page-review/` | 10 | 10 |
| `/chapter/mixtures-mindmap/` | 10 | 10 |
| `/chapter/reported-speech-flashcards/` | 10 | 10 |
| `/chapter/sst-consolidated-map-points/` | 10 | 10 |

## Interactive states

The following states are checked at desktop and mobile widths in both schemes. The raw results are in [state-qa.json](state-qa.json).

| State | Runs | Passing |
| --- | ---: | ---: |
| Search results dialog | 4 | 4 |
| Search empty state | 4 | 4 |
| Library saved empty state | 4 | 4 |
| Official exam collection | 4 | 4 |
| Personal list deletion confirmation | 4 | 4 |
| Theme GRID Horizon | 4 | 4 |
| Theme Daylight | 4 | 4 |
| Theme Night | 4 | 4 |
| Theme Minimalism | 4 | 4 |
| Theme Swiss Style | 4 | 4 |
| Theme Neo Swiss | 4 | 4 |
| Theme Editorial Style | 4 | 4 |
| Theme Aurora | 4 | 4 |
| Theme Solar | 4 | 4 |
| Theme Monochrome | 4 | 4 |
| Reader focus mode | 4 | 4 |
| Reader export menu | 4 | 4 |
| Mobile navigation expanded | 2 | 2 |
| Mobile chapter outline | 2 | 2 |

## Interaction tests

- Pass — Search failure, retry, focus trap and keyboard dismissal
- Pass — Offline download, disconnected reading and removal
- Pass — Offline library removes orphaned caches
- Pass — Theme import validation and persisted selection
- Pass — Homepage settings invalid files, reset and export
- Pass — Exam packs and reordering
- Pass — Math fixture, alignment, chemistry and streamed completion
- Pass — Subject navigation, history and adversarial filters
- Pass — Reader bookmarks and focus mode expose their state
- Pass — Custom theme creation and deletion confirmation
- Pass — Practice answers expose their current disclosure state
- Pass — Not-found page recovery

## Reader action matrix

The [reader action results](reader-qa.json) cover bookmarks, focus mode, outline targets, original PDF printing, PDF/HTML/Markdown downloads, and offline save and removal for every chapter.

| Chapter | Checks | Errors |
| --- | ---: | ---: |
| `data-literacy-one-page-review` | 7 | 0 |
| `english-grammar-300-practice` | 7 | 0 |
| `generative-ai-one-page-review` | 7 | 0 |
| `grade-9-ai-unit-2-data-literacy-notes` | 7 | 0 |
| `grade-9-ai-unit-4-generative-ai-notes` | 7 | 0 |
| `grade-9-ai-unit-5-green-skills-notes` | 7 | 0 |
| `grade-9-english-article-writing-notes` | 7 | 0 |
| `grade-9-english-beehive-a-legend-of-the-northland-notes` | 7 | 0 |
| `grade-9-english-beehive-my-childhood-notes` | 7 | 0 |
| `grade-9-english-beehive-reach-for-the-top-santosh-yadav-notes` | 7 | 0 |
| `grade-9-english-grammar-notes` | 7 | 0 |
| `grade-9-english-kaveri-the-last-leaf-notes` | 7 | 0 |
| `grade-9-english-moments-the-last-leaf-notes` | 7 | 0 |
| `grade-9-english-reading-comprehension-notes` | 7 | 0 |
| `grade-9-geograph-shaping-of-the-earth-s-surface-grid` | 7 | 0 |
| `grade-9-geography-atmosphere-and-climate-grid` | 7 | 0 |
| `grade-9-geography-atmosphere-and-climate-notes` | 7 | 0 |
| `grade-9-geography-shaping-of-the-earths-surface-notes` | 7 | 0 |
| `grade-9-history-state-and-society-up-to-1000-ce-grid` | 7 | 0 |
| `grade-9-history-state-and-society-up-to-1000-ce-notes` | 7 | 0 |
| `grade-9-mathematics-consolidated-formula-sheet` | 7 | 0 |
| `grade-9-maths-ch11-surface-areas-and-volumes-old-curriculum-exam-sheet` | 7 | 0 |
| `grade-9-maths-ch5-im-up-and-down-round-and-round-exam-sheet` | 7 | 0 |
| `grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet` | 7 | 0 |
| `grade-9-maths-ch7-the-mathematics-of-maybe-probability-exam-sheet` | 7 | 0 |
| `grade-9-maths-ch8-predicting-what-comes-next-sequences-progressions-exam-sheet` | 7 | 0 |
| `grade-9-maths-formulas-only` | 7 | 0 |
| `grade-9-maths-formulas-with-diagrams` | 7 | 0 |
| `grade-9-science-ch5-mixtures-separation-notes` | 7 | 0 |
| `grade-9-science-ch5-mixtures-separation-quick-revision` | 7 | 0 |
| `grade-9-science-force-and-laws-of-motion-notes` | 7 | 0 |
| `grade-9-science-force-and-laws-of-motion-quick-revision` | 7 | 0 |
| `grade-9-science-plant-kingdom-notes` | 7 | 0 |
| `grade-9-science-plant-kingdom-quick-revision` | 7 | 0 |
| `grade-9-science-reproduction-how-life-continues-notes` | 7 | 0 |
| `grade-9-science-reproduction-how-life-continues-quick-revision` | 7 | 0 |
| `grade-9-science-simple-machines-notes` | 7 | 0 |
| `grade-9-science-simple-machines-quick-revision` | 7 | 0 |
| `green-skills-one-page-review` | 7 | 0 |
| `mixtures-mindmap` | 7 | 0 |
| `reported-speech-flashcards` | 7 | 0 |
| `sst-consolidated-map-points` | 7 | 0 |

## Scope

The library is a static public site. It has no authentication wall, server-side account management, pagination or live streaming endpoint. Personal lists and settings are stored on the device. The math fixture simulates incremental input and checks literal code/input preservation. Automated checks cannot prove every possible input, assistive technology or device behaves correctly. Original PDFs remain separate downloads and should be reviewed against their source editions.
