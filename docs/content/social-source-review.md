# Grade IX social science source review

The private research folder contains downloaded NCERT textbook chapters and extracted text. The public library contains original study explanations and diagrams. School handouts were checked alongside the textbook chapters.

| Chapter | Textbook | School handout | Review focus |
|---|---|---|---|
| 2 · Shaping of Earth’s Surface | Part I · SHA-256 `49ac14f6cfaa175cc7e77a61659cf6a219c63a15475d40b5a1ded1112670a0e3` | 157, 156 | Plate boundaries, weathering, agents, hazards |
| 3 · Atmosphere and Climate | Part I · SHA-256 `304075eec88c0d854645c2a478fff5649abbb53d8b48e753a103aa2e56fb4317` | 087 | Layers, seasons, monsoon, climate change |
| 4 · Early Humans and Beginning of Civilisation | Part I · SHA-256 `eaa8f235cd89d4f8800d20a61e970cf3724539da7ba717b786bee84121d47412` | 163 | Evidence, Stone Age, regional sites and civilisations |
| 5 · State and Society up to 1000 CE | Part I · SHA-256 `cbe0a93f4ad84104d23be24eecb7e39a17fdb3721968bc0ff048b4a634c7157a` | 170 | Administration, social groups, ethics, knowledge and trade |
| 6 · Democracy | Part I · SHA-256 `0c68a44a8e3fd773cf78814061b7299ca355015103255478db5fdbbef7713340` | 199 | Principles, forms, case studies and participation |
| 7 · Elections | Part I · SHA-256 `14bb378973626e7280dbc09a91815162ff6a4353187bd03b1cff0200a7b077a3` | 197 | Representation, institutions, rules and challenges |
| 8 · Building Blocks in Economics | Part I · SHA-256 `613622465160a0f98af38bdbf55c08385ad085c9d747cb736de316db98ce2898` | 062 | Scarcity, production, systems and welfare |
| 9 · The Price Puzzle | Part I · SHA-256 `09a5428e5111d8e9443ee35157ad352be40fa7a8fcabd04b78fd2095534b4ef4` | 052 | Demand, supply, equilibrium and intervention |

Life on Earth uses Part II, Chapter 2 and school handout 018.

## Review limits

The reviewed editions cover the principal concepts and worked applications. Classroom map locations, worksheet-specific questions, and all textbook activity responses still require separate verification. The edition consistency tests check publication integrity. They do not certify every learning outcome.

## Reproduce

Run `node scripts/content/validate-editions.mjs` and `node --test tests/social-editions.test.mjs`. The chart specifications and rendering scripts are in `scripts/omnistudio/`. The published Markdown includes source links.
