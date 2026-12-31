import type { Exam } from "./types";

export type Portion = {
  subject: string;
  topics: string[];
  resources?: string[];
};
export type ExamDay = { date: string; label: string; portions: Portion[] };
export type ExamSchedule = Exam & { days: ExamDay[]; notes: string[] };
const p = (
  subject: string,
  topics: string,
  resources: string[] = [],
): Portion => ({
  subject,
  topics: topics.split("|"),
  resources,
});
const day = (date: string, label: string, ...portions: Portion[]): ExamDay => ({
  date,
  label,
  portions,
});
const science = [
  "grade-9-science-ch5-mixtures-separation-notes",
  "grade-9-science-force-and-laws-of-motion-notes",
  "grade-9-science-simple-machines-notes",
  "grade-9-science-reproduction-how-life-continues-notes",
  "grade-9-science-plant-kingdom-notes",
];
const maths = [
  "grade-9-maths-ch5-im-up-and-down-round-and-round-exam-sheet",
  "grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet",
  "grade-9-maths-ch7-the-mathematics-of-maybe-probability-exam-sheet",
  "grade-9-maths-ch8-predicting-what-comes-next-sequences-progressions-exam-sheet",
  "grade-9-maths-ch11-surface-areas-and-volumes-old-curriculum-exam-sheet",
];
const geography = [
  "grade-9-geography-shaping-of-the-earths-surface-notes",
  "grade-9-geography-atmosphere-and-climate-notes",
];
const english = [
  "grade-9-english-beehive-my-childhood-notes",
  "grade-9-english-beehive-reach-for-the-top-santosh-yadav-notes",
  "grade-9-english-beehive-a-legend-of-the-northland-notes",
  "grade-9-english-moments-the-last-leaf-notes",
  "grade-9-english-grammar-notes",
  "grade-9-english-reading-comprehension-notes",
  "grade-9-english-article-writing-notes",
];
const englishGrammar =
  "Modals|Tenses|Editing|Subject–verb agreement|Determiners|Reported speech|Articles";
const ai = [
  "grade-9-ai-unit-2-data-literacy-notes",
  "grade-9-ai-unit-4-generative-ai-notes",
  "grade-9-ai-unit-5-green-skills-notes",
];
const oldMath =
  "Old Ch 1 · Number Systems|Old Ch 2 · Polynomials (including new-book topics)|Old Ch 7 · Triangles|Old Ch 8 · Quadrilaterals|Old Ch 13 · Surface Areas and Volumes";
const newMath =
  "New Ch 1 · Orienting Yourself: The Use of Coordinates|New Ch 5 · I’m Up and Down, and Round and Round|New Ch 6 · Measuring Space: Perimeter and Area|New Ch 7 · The Mathematics of Maybe: Introduction to Probability|New Ch 8 · Predicting What Comes Next: Exploring Sequences and Progressions|New Ch 9 · Propositions and their Converses|New Ch 10 · How Quantities Combine: Understanding Data|New Ch 13 · Two Variables, One Line";
const prose =
  "The Sound of Music · Evelyn Glennie and Bismillah Khan|A Truly Beautiful Mind|My Childhood|Reach for the Top · Santosh Yadav";
const poetry = "Wind|Rain on the Roof|A Legend of Northland|On Killing a Tree";
const moments =
  "The Adventures of Toto|The Happy Prince|The Last Leaf|The Beggar";
const writing =
  "Notice|Descriptive writing · person or place|Letter to the Editor|Informal invitation|Formal email|Magazine article|Narrative essay";
const aiTheory =
  "Unit 1 · AI Reflection, Project Cycle and Ethics|Unit 2 · Data Literacy|Unit 3 · Math for AI (Statistics and Probability)|Unit 4 · Introduction to Generative AI|Unit 5 · Introduction to Python";
const employ =
  "Unit 1 · Communication Skills|Unit 2 · Self-Management Skills|Unit 3 · Information and Communication Technology Skills|Unit 4 · Entrepreneurship Skills|Unit 5 · Green Skills";
const phys =
  "Motion|Force and Laws of Motion|Work, Energy and Simple Machines|Sound";
const history =
  "Ch 4 · Early Humans and Beginning of Civilisation|Ch 5 · State and Society up to 1000 CE";
export const examSchedules: ExamSchedule[] = [
  {
    id: "grade-9-preparatory-2027",
    name: "Grade IX · Preparatory Examination 2026–27",
    ids: [
      ...new Set([
        ...english,
        ...geography,
        "grade-9-history-state-and-society-up-to-1000-ce-notes",
        ...maths,
        ...science,
        ...ai,
      ]),
    ],
    notes: [
      "English and optional subjects · 50 marks. Artificial Intelligence · 25 marks.",
      "Mathematics excludes starred questions in the new book. Refer to R S Aggarwal, chapter-end worksheets and class work.",
      "Social Science · Practise diagrams from the handouts.",
      "AI Python theory · pages 3–72 and 75–85.",
    ],
    days: [
      day(
        "2027-01-04",
        "Monday",
        p(
          "English · Reading",
          "Discursive passage|Case-based factual passage",
          [english[5]],
        ),
        p("English · Grammar", englishGrammar, [english[4]]),
        p("Beehive · Prose", prose, english.slice(0, 2)),
        p("Beehive · Poetry", poetry, [english[2]]),
        p("Moments", moments, [english[3]]),
        p(
          "English · Writing",
          "Notice|Descriptive writing · person or place|Letter to the Editor|Informal invitation|Formal email|Magazine article|Letter for placing an order|Narrative essay",
          [english[6]],
        ),
      ),
      day(
        "2027-01-06",
        "Wednesday",
        p("History", history, [
          "grade-9-history-state-and-society-up-to-1000-ce-notes",
        ]),
        p(
          "Geography",
          "Ch 2 · Shaping of Earth’s Surface|Ch 3 · Atmosphere and Climate",
          geography,
        ),
        p("Civics", "Ch 6 · Democracy|Old Ch 3 · Electoral Politics"),
        p(
          "Economics",
          "Ch 8 · Building Blocks in Economics: The Problem of Choice",
        ),
      ),
      day(
        "2027-01-08",
        "Friday",
        p("Mathematics · Old book", oldMath, [maths[4]]),
        p("Mathematics · New book", newMath, maths.slice(0, 4)),
      ),
      day(
        "2027-01-11",
        "Monday",
        p(
          "Biology",
          "The Fundamental Unit of Life|Tissues in Action|Reproduction: How Life Continues|Patterns in Life: Diversity and Classification (till plant kingdom)",
          science.slice(3),
        ),
        p(
          "Chemistry",
          "Atoms and Molecules|Structure of Atom|Exploration of Mixtures and their Separation Techniques",
          [science[0]],
        ),
        p("Physics", phys, science.slice(1, 3)),
      ),
      day(
        "2027-01-13",
        "Wednesday",
        p(
          "Hindi",
          "अपठित गद्यांश|वाक्य|निपात|मुहावरे 56–70|पर्यायवाची 36–50|उपसर्ग / प्रत्यय|स्पर्श · एवरेस्ट : मेरी शिखर यात्रा|वैज्ञानिक चेतना के वाहक : चंद्रशेखर वेंकट रामन|तुम कब जाओगे, अतिथि|नए इलाके में|खुशबू रचते हैं हाथ|अनिपद (verify title with textbook)|संचयन · स्मृति|मेरा निजी पुस्तकालय|चित्र वर्णन|अनुच्छेद",
        ),
        p(
          "Kannada",
          "ಬೆಡಗಿನ ತಾಣ ಜಯಪುರ|ಪ್ರಜಾನಿಷ್ಠೆ|ಆದರ್ಶ ಶಿಕ್ಷಕ ಸರ್ವಶಪಲ್ಲಿ ರಾಧಾಕೃಷ್ಣನ್|ಜನಪದ ಕಲೆಗಳ ವೈಭವ|ಹೊಸ ಹಾಡು|ಪಾರಿವಾಳ|ನಿನ್ನ ಮುತ್ತಿನ ಸತ್ತಿಗೆಯನಿತ್ತಿ ಸಲಹು|ಕನ್ನಡ ನಾಡು ನುಡಿ|ನನ್ನಾಸೆ|ಪುಟ್ಟ ಹಕ್ಕಿ|ಉರಿದ ಬದುಕು|ಸಂಧಿಗಳು|ಸಮಾಸಗಳು|ದ್ವಿರುಕ್ತಿ|ಜೋಡಿಪದ|ಅನುಕರಣಾವ್ಯಯ|ನಾಮಪದಗಳು|ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ|ಸರ್ವನಾಮ|ಕಾಲಗಳು|ಕರ್ತರಿ–ಕರ್ಮಣಿ ಪ್ರಯೋಗ|ಧಾತು|ಕ್ರಿಯಾಪದ|ಕ್ರಿಯಾರ್ಥಕಗಳು|ವಿರುದ್ಧ ಪದ|ತತ್ಸಮ–ತದ್ಭವ|ಸಮಾನಾರ್ಥಕ ಪದ|ಅರ್ಥವ್ಯತ್ಯಾಸ|ಸಂಶ್ಲಿಷ್ಟ ವಾಕ್ಯ ರಚನೆ|ಗಾದೆಗಳು|ಗ್ರಾಮ್ಯ–ಗ್ರಾಂಥಿಕ ರೂಪ|Spiral Worksheets 1–3",
        ),
        p(
          "Sanskrit",
          "अपठितावबोधनम्|पत्रलेखनम्|चित्राधारितवर्णनम्|अनुच्छेदलेखनम्|संवादपूर्तिः|कथापूर्तिः|उच्चारणस्थानानि|स्वरसन्धिः|व्यञ्जनसन्धिः|विसर्गसन्धिः|कारक–उपपदविभक्तिः|शब्दरूपाणि|धातुरूपाणि|प्रत्ययाः|अव्ययानि|सङ्ख्याः|पठितावबोधनम् · अविवेकः परमापदां पदम्, पाथेयम्, विजयतां स्वदेशः, विद्यया भान्ति सद्गुणाः, कर्मणा याति संसिद्धिम्, तत् त्वम् असि, तरवे नमोऽस्तु, न धर्मवृद्धेषु वयः समीक्ष्यते, कवरिताम् वरयताम् यातम् च (verify spellings against book)|गद्यांश, पद्यांश, नाट्यांश प्रश्नाः|रेखाङ्कितपदानि आधारित प्रश्ननिर्माणम्|श्लोकस्य अन्वयलेखनम्|क्रियापूर्तिः|उचितानुवाचनम्",
        ),
        p(
          "French",
          "Leçon 8 · Faire des achats|Leçon 9 · Un dîner en famille|Leçon 10 · La mode|Leçon 11 · Les fêtes|Leçon 12 · La Francophonie",
        ),
      ),
      day(
        "2027-01-14",
        "Thursday",
        p(
          "AI · Subject-specific skills",
          aiTheory.replace(
            "Unit 5 · Introduction to Python",
            "Unit 5 · Introduction to Python, pages 3–72 and 75–85",
          ),
          ai.slice(0, 2),
        ),
        p("AI · Employability", employ.split("|").slice(1).join("|"), [ai[2]]),
      ),
    ],
  },
  {
    id: "grade-9-annual-2027",
    name: "Grade IX · Annual Examination 2026–27",
    ids: [
      ...new Set([
        ...english,
        ...geography,
        "grade-9-history-state-and-society-up-to-1000-ce-notes",
        ...maths,
        ...science,
        ...ai,
        "sst-consolidated-map-points",
      ]),
    ],
    notes: [
      "Core subjects and languages · 80 marks. Artificial Intelligence · 50 marks.",
      "R3, advanced Mathematics, and advanced Science and Art take place during regular school hours.",
      "Mathematics excludes starred questions in the new book. Refer to R S Aggarwal, chapter-end worksheets and class work.",
      "AI theory and practical are listed separately. The theory Python portion runs through page 85.",
    ],
    days: [
      day(
        "2027-01-27",
        "Wednesday",
        p("R3 · Hindi", "वर्णमाला|संज्ञा|कंजूस और सोना"),
        p(
          "R3 · Sanskrit",
          "अपठितावबोधनम्|वर्णमाला|गुणरत्नाक्षराणि (verify spelling)|वर्णविच्छेदः|वर्णसंयोजनम्|उच्चारणस्थानानि",
        ),
        p("R3 · Kannada", "ಸೇತು ಬಂಧ (Bridge Course)|ಆದರ್ಶ ಮಾನವ ವ್ಯಕ್ತಿತ್ವ|ಹೇಮಂತ್"),
      ),
      day(
        "2027-01-28",
        "Thursday",
        p(
          "Advanced Mathematics",
          "Ch 1 · Sets|Ch 2 · Logarithms|Ch 3 · Relations and Functions|Ch 4 · Coordinate Geometry|Ch 5 · Combinatorics|Ch 6 · Exploring Some More Progressions",
        ),
      ),
      day(
        "2027-01-29",
        "Friday",
        p(
          "Art",
          "Portrait drawing · any character, anime, manga or realistic|Any medium",
        ),
        p(
          "Advanced Science · Physics",
          "Measurement – Foundation of Science|Understanding Motion through Experience|Newton’s Laws of Motion|The Geometry of Power – Advanced Simple Machines|Work and Energy",
        ),
        p(
          "Advanced Science · Chemistry",
          "Structure of Atom|Chemical Bonding|Mixtures and their Separation",
        ),
        p(
          "Advanced Science · Biology",
          "Microscope and Microscopy|Engineering Life: Miracles in Biotechnology",
        ),
      ),
      day(
        "2027-02-01",
        "Monday",
        p(
          "AI · Theory",
          aiTheory.replace(
            "Unit 5 · Introduction to Python",
            "Unit 5 · Introduction to Python, through page 85",
          ) +
            "|" +
            employ,
          ai,
        ),
        p(
          "AI · Practical",
          "Simple programs using input and output functions|Variables, arithmetic operators, expressions and data types|Flow of control and conditions · if, if…elif…else, for and while loops|Lists",
        ),
      ),
      day(
        "2027-02-03",
        "Wednesday",
        p(
          "Science · Physics",
          phys +
            "|Earth as a System: Energy, Matter and Life · through section 13.2.3 (Ocean currents), inclusive",
          science.slice(1, 3),
        ),
        p(
          "Science · Chemistry",
          "Old Ch 3 · Atoms and Molecules|Old Ch 4 · Structure of Atom|New Exploration Ch 5 · Exploring Mixtures and their Separation Techniques",
          [science[0]],
        ),
        p(
          "Science · Biology",
          "The Fundamental Unit of Life|Tissues in Action|Reproduction: How Life Continues|Patterns in Life: Diversity and Classification|Earth as a System: Energy, Matter and Life · Biogeochemical cycles",
          science.slice(3),
        ),
      ),
      day(
        "2027-02-05",
        "Friday",
        p(
          "Hindi",
          "अपठित गद्यांश|संज्ञा|सर्वनाम|उपसर्ग–प्रत्यय|अर्थ के आधार पर वाक्य|निपात|समानार्थी 51–65|मुहावरे 71–85|स्पर्श · दुःख का अधिकार|एवरेस्ट मेरी शिखर यात्रा|तुम कब जाओगे अतिथि|वैज्ञानिक चेतना के वाहक : चंद्रशेखर वेंकट रामन|रैदास के पद|रहीम के दोहे|अग्निपथ|गीत–अगीत|नए इलाके में|खुशबू रचते हैं हाथ|संचयन · गिल्लू, स्मृति, कल्लू कुम्हार की उनाकोटी, मेरा निजी पुस्तकालय|अनुच्छेद|अनौपचारिक पत्र|संवाद|चित्र वर्णन",
        ),
        p(
          "Kannada",
          "ಬೆಡಗಿನ ತಾಣ ಜಯಪುರ|ಪ್ರಜಾನಿಷ್ಠೆ|ಆದರ್ಶ ಶಿಕ್ಷಕ ಸರ್ವಶಪಲ್ಲಿ ರಾಧಾಕೃಷ್ಣನ್|ಜನಪದ ಕಲೆಗಳ ವೈಭವ|ಹರಿಲವಲೆ|ಹೊಸ ಹಾಡು|ಪಾರಿವಾಳ|ನಿನ್ನ ಮುತ್ತಿನ ಸತ್ತಿಗೆಯನಿತ್ತು ಸಲಹು|ಕನ್ನಡ ನಾಡು ನುಡಿ|ಹೇಮಂತ್|ನನ್ನಾಸೆ|ಪುಟ್ಟ ಹಕ್ಕಿ|ಉರಿದ ಬದುಕು|ಗುಣಸಾಗರಿ ಪಂಢರಿಬಾಯಿ|ಸಂಧಿಗಳು|ಸಮಾಸಗಳು|ದ್ವಿರುಕ್ತಿ|ಜೋಡಿಪದ|ಅನುಕರಣಾವ್ಯಯ|ನಾಮಪದಗಳು|ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ|ಸರ್ವನಾಮ|ಕಾಲಗಳು|ಕರ್ತರಿ–ಕರ್ಮಣಿ ಪ್ರಯೋಗ|ಧಾತು|ಕ್ರಿಯಾಪದ|ಕ್ರಿಯಾರ್ಥಕಗಳು|ವಿರುದ್ಧ ಪದ|ತತ್ಸಮ–ತದ್ಭವ|ಸಮಾನಾರ್ಥಕ ಪದ|ಅರ್ಥವ್ಯತ್ಯಾಸ|ಸಂಶ್ಲಿಷ್ಟ ವಾಕ್ಯ ರಚನೆ|ಗಾದೆಗಳು|ಗ್ರಾಮ್ಯ–ಗ್ರಾಂಥಿಕ ರೂಪ|ಪ್ರಬಂಧ|ಪತ್ರಲೇಖನ|ವರದಿ|ಅಪಠಿತ ಗದ್ಯ|ಪಠಿತ ಗದ್ಯ|ಪಠಿತ ಪದ್ಯ|Spiral Worksheets 1–4",
        ),
        p(
          "Sanskrit",
          "No annual portion listed in the supplied notice; confirm with the teacher",
        ),
        p(
          "French",
          "Leçon 8 · Faire des achats|Leçon 9 · Un dîner en famille|Leçon 10 · La mode|Leçon 11 · Les fêtes|Leçon 12 · La Francophonie",
        ),
      ),
      day(
        "2027-02-08",
        "Monday",
        p(
          "English · Reading",
          "Discursive passage|Case-based factual passage with visual input · statistical data or chart",
          [english[5]],
        ),
        p("English · Writing", writing, [english[6]]),
        p("English · Grammar", englishGrammar, [english[4]]),
        p("Beehive · Prose", "The Fun They Had|" + prose, english.slice(0, 2)),
        p("Beehive · Poetry", "The Road Not Taken|" + poetry, [english[2]]),
        p("Moments", "The Lost Child|" + moments, [english[3]]),
      ),
      day(
        "2027-02-10",
        "Wednesday",
        p("Mathematics · Old book", oldMath, [maths[4]]),
        p("Mathematics · New book", newMath, maths.slice(0, 4)),
      ),
      day(
        "2027-02-12",
        "Friday",
        p("History", history + "|Old Ch 1 · The French Revolution", [
          "grade-9-history-state-and-society-up-to-1000-ce-notes",
        ]),
        p(
          "Geography",
          "Ch 2 · Shaping of Earth’s Surface|Ch 3 · Atmosphere and Climate|Life on Earth|Old Ch 2 · Physical Features of India",
          geography,
        ),
        p(
          "Civics",
          "Ch 6 · Democracy|Ch 7 · Elections|Old book · What is Democracy? Why Democracy?",
        ),
        p(
          "Economics",
          "Ch 8 · Building Blocks in Economics: The Problem of Choice|Ch 9 · The Price Puzzle: What Drives the Market",
        ),
        p("Map work", "Prescribed map work · use class handouts", [
          "sst-consolidated-map-points",
        ]),
      ),
    ],
  },
];

// Links identify related study resources. A link does not certify that every
// topic in an advanced or old/new textbook portion has been covered.
const related: [string, string[]][] = [
  ["motion", ["motion"]],
  ["atoms-molecules", ["atoms and molecules", "atoms & molecules"]],
  ["structure-atom", ["structure of atom"]],
  ["fundamental-cell", ["fundamental unit of life"]],
  ["tissues", ["tissues in action"]],
  ["sound", ["sound"]],
  ["earth-system", ["earth as a system"]],
  ["early-humans", ["early humans"]],
  ["democracy", ["ch 6 democracy"]],
  ["elections", ["ch 7 elections"]],
  ["economics-choice", ["building blocks in economics"]],
  ["price-puzzle", ["price puzzle"]],
  ["number-systems", ["number systems"]],
  ["polynomials", ["polynomials"]],
  ["triangles", ["triangles"]],
  ["quadrilaterals", ["quadrilaterals"]],
  ["coordinates", ["orienting yourself"]],
  ["propositions", ["propositions and their convers"]],
  ["data", ["how quantities combine"]],
  ["two-variables", ["two variables one line"]],
  ["ai-python", ["introduction to python"]],
  ["ai-project", ["ai reflection", "project cycle and ethics"]],
  ["sound-of-music", ["the sound of music"]],
  ["truly-beautiful-mind", ["a truly beautiful mind"]],
  ["wind", ["wind"]],
  ["rain-roof", ["rain on the roof"]],
  ["happy-prince", ["the happy prince"]],
  ["toto", ["the adventures of toto"]],
  ["road-not-taken", ["the road not taken"]],
  ["french-revolution", ["the french revolution"]],
  ["physical-india", ["physical features of india"]],
  ["sets", ["ch 1 sets"]],
  ["logarithms", ["logarithms"]],
  ["relations-functions", ["relations and functions"]],
  ["coordinates", ["coordinate geometry"]],
  ["combinatorics", ["combinatorics"]],
  ["advanced-progressions", ["exploring some more progressions"]],
  ["measurement", ["measurement foundation of science"]],
  ["motion", ["understanding motion through experience"]],
  ["chemical-bonding", ["chemical bonding"]],
  ["microscopy", ["microscope and microscopy"]],
  ["biotechnology", ["engineering life miracles in biotechnology"]],
  [
    "english-writing",
    [
      "notice",
      "descriptive writing",
      "letter to the editor",
      "informal invitation",
      "formal email",
      "magazine article",
      "narrative essay",
    ],
  ],
  [
    "english-grammar",
    [
      "modals",
      "tenses",
      "editing",
      "subject verb agreement",
      "determiners",
      "reported speech",
      "articles",
    ],
  ],
  ["reading-skills", ["discursive passage", "case based factual passage"]],
  ["math-ai", ["math for ai"]],
  [
    "ai-practical",
    [
      "simple programs using input and output functions",
      "flow of control and conditions",
    ],
  ],
  [
    "employability",
    [
      "communication skills",
      "self management skills",
      "information and communication technology skills",
      "entrepreneurship skills",
      "green skills",
    ],
  ],
  ["fun-they-had", ["the fun they had"]],
  ["lost-child", ["the lost child"]],
  ["beggar", ["the beggar"]],
  ["poetic-tree", ["on killing a tree"]],
  [
    "french-lessons",
    [
      "faire des achats",
      "un diner en famille",
      "la mode",
      "les fetes",
      "la francophonie",
    ],
  ],
];
// Guided companions supplement the existing textbook and editorial resources.
const guided: [string, string[]][] = [
  ["perimeter-area", ["measuring space"]],
  ["motion", ["motion"]],
  ["force", ["force and laws of motion", "newton’s laws of motion"]],
  ["sound", ["sound"]],
  ["mixtures", ["exploration of mixtures", "exploring mixtures", "mixtures and their separation"]],
  ["probability", ["the mathematics of maybe"]],
  ["sequences", ["predicting what comes next"]],
  ["english-grammar", ["modals", "reported speech", "articles"]],
  ["english-writing", ["notice", "letter to the editor", "narrative essay", "magazine article"]],
  ["english-reading", ["discursive passage", "case-based factual passage"]],
  ["reproduction", ["reproduction: how life continues"]],
  ["classification", ["patterns in life: diversity and classification"]],
];
const reviewedSocial: [string, RegExp, string[]][] = [
  ["history-early", /history/i, ["early humans"]],
  ["history-state", /history/i, ["state and society"]],
  ["geography-surface", /geography/i, ["shaping of earths surface", "shaping of the earths surface"]],
  ["geography-climate", /geography/i, ["atmosphere and climate"]],
  ["geography-life", /geography/i, ["life on earth"]],
  ["civics-democracy", /civics/i, ["democracy"]],
  ["civics-elections", /civics/i, ["electoral politics", "elections"]],
  ["economics-choice", /economics/i, ["building blocks in economics"]],
  ["price-puzzle", /economics/i, ["price puzzle"]],
];
const normalTopic = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
for (const schedule of examSchedules) {
  for (const day of schedule.days) {
    for (const portion of day.portions) {
      const links = new Set(portion.resources || []);
      if (
        portion.subject.startsWith("Kannada") ||
        portion.subject.includes("Kannada")
      )
        links.add("grade-9-kannada-language-study-grid-academic");
      if (
        portion.subject.includes("Sanskrit") &&
        !portion.topics.some((topic) => topic.startsWith("No annual portion"))
      )
        links.add("grade-9-sanskrit-grammar-study-grid-academic");
      if (portion.subject.includes("Hindi"))
        links.add("grade-9-hindi-grammar-study-grid-academic");
      if (portion.subject.includes("Hindi"))
        links.add("grade-9-hindi-literature-study-grid-academic");
      for (const topic of portion.topics) {
        const r3Guides: [RegExp, string][] = [
          [/R3 · Hindi/i, "hindi-r3"],
          [/R3 · Sanskrit/i, "sanskrit-r3"],
          [/R3 · Kannada/i, "kannada-r3"],
          [/^Art$/i, "art-portrait"],
        ];
        for (const [subject, slug] of r3Guides)
          if (subject.test(portion.subject))
            links.add("grade-9-" + slug + "-reviewed-grid-academic");
        const skillGuides: [RegExp, string, RegExp][] = [
          [/Hindi/i, "hindi-grammar", /व्याकरण|व्ययकरण|व्यय|व्य|लेखन|लेखि|संज्ञा|वर्णमाला/],
          [/Kannada/i, "kannada-grammar", /ವ್ಯಾಕರಣ|ವ್ಯಯ|ವ್ಯಾಕ|ಪತ್ರ|ಪ್ರಬಂಧ|ಅಪಠಿತ|ಅಭ್ಯಾಸ/],
          [/Sanskrit/i, "sanskrit-grammar", /व्याकरण|व्यय|व्य|रचनात्मक|रचियत|अपठित|अठि|अनुप्रयुक्त|अिुप्रर्ुक्त/],
          [/English/i, "english-writing", /writing|notice|descriptive|letter|invitation|email|article|essay/i],
          [/English/i, "english-reading", /comprehension|discursive|case.based|unseen passage/i],
        ];
        for (const [subject, slug, pattern] of skillGuides)
          if (subject.test(portion.subject) && pattern.test(topic))
            links.add("grade-9-" + slug + "-reviewed-grid-academic");
        const supplementChapters: [RegExp, string, string[]][] = [
          [/Advanced Level.*Mathematics/i, "math-sets", ["Sets"]],
          [/Advanced Level.*Mathematics/i, "math-logarithms", ["Logarithms"]],
          [/Advanced Level.*Mathematics/i, "math-relations", ["Relations and Functions"]],
          [/Advanced Level.*Mathematics/i, "math-coordinate-geometry", ["Coordinate Geometry"]],
          [/Advanced Level.*Mathematics/i, "math-combinatorics", ["Combinatorics"]],
          [/Advanced Level.*Mathematics/i, "math-progressions", ["Exploring some more Progressions"]],
          [/Advanced Science/i, "science-measurement", ["Measurement"]],
          [/Advanced Science/i, "science-bonding", ["Chemical Bonding"]],
          [/Advanced Science/i, "science-microscopy", ["Microscope and Microscopy"]],
          [/Advanced Science/i, "science-biotechnology", ["Engineering Life"]],
          [/Biology/i, "science-earth-cycles", ["Biogeochemical cycles"]],
          [/Physics/i, "science-earth-oceans", ["Earth as a System"]],
          [/History/i, "history-french-revolution", ["French Revolution"]],
          [/Geography/i, "geography-physical-india", ["Physical feature of India"]],
          [/Civics/i, "civics-democracy-old", ["What is democracy"]],
          [/English/i, "english-fun-they-had", ["The Fun They Had"]],
          [/English/i, "english-road-not-taken", ["The Road Not Taken"]],
          [/English/i, "english-lost-child", ["The Lost Child"]],
        ];
        for (const [subject, slug, aliases] of supplementChapters)
          if (subject.test(portion.subject) && aliases.some(a => topic.toLowerCase().includes(a.toLowerCase())))
            links.add("grade-9-" + slug + "-reviewed-grid-academic");
        if (/French/.test(portion.subject)) {
          const frenchChapters: [string, string][] = [
            ["Faire des achats", "achats"], ["Un dîner en famille", "diner"],
            ["La mode", "mode"], ["Les fêtes", "fetes"], ["La Francophonie", "francophonie"],
          ];
          for (const [title, slug] of frenchChapters)
            if (topic.toLowerCase().includes(title.toLowerCase())) links.add("grade-9-french-" + slug + "-reviewed-grid-academic");
        }
        if (/Sanskrit/.test(portion.subject)) {
          const sanskritChapters: [string, string][] = [
            ["अविवेक", "aviveka"], ["पाथेयम्", "patheyam"], ["विजयतां स्वदेश", "vijayatam"],
            ["सद्गुणाः", "vidyaya"], ["संसिद्धिम्", "karmana"], ["तत् त्वम् असि", "tat-tvam"],
            ["तरवे नमो", "tarave"], ["न धर्मवृद्धेषु", "dharmavriddha"], ["कवरिताम", "kavayami"], ["कवयामि", "kavayami"],
          ];
          for (const [title, slug] of sanskritChapters)
            if (topic.includes(title)) links.add("grade-9-sanskrit-" + slug + "-reviewed-grid-academic");
        }
        if (/Kannada/.test(portion.subject)) {
          const kannadaChapters: [string, string][] = [
            ["ಬೆಡಗಿನ ತಾಣ", "jayapura"], ["ಪ್ರಜಾನಿಷ್ಠೆ", "prajanishthe"],
            ["ಆದರ್ಶ ಶಿಕ್ಷಕ", "teacher"], ["ಜನಪದ ಕಲೆಗಳ", "folk"], ["ಹರಿಲೀಲೆ", "haraleele"],
            ["ಹೊಸ ಹಾಡು", "hosa-hadu"], ["ಪಾರಿವಾಳ", "parivala"], ["ಪಾರಿರಾಳ", "parivala"],
            ["ನಿನ್ನ ಮುತ್ತಿನ", "ninna"], ["ಕನ್ನಡ ನಾಡು ನುಡಿ", "nadu-nudi"], ["ಹೇಮಂತ್", "hemanta"],
            ["ಹೇಮಂತ", "hemanta"], ["ನನ್ನಾಸೆ", "nannase"], ["ಪುಟ್ಟ ಹಕ್ಕಿ", "putta-hakki"],
            ["ಪುಟ್ಟಹಕ್ಕಿ", "putta-hakki"], ["ಉರಿದ ಬದುಕು", "urida-baduku"],
            ["ಗುಣಸಾಗರಿ", "gunasagari"],
          ];
          for (const [title, slug] of kannadaChapters)
            if (topic.includes(title)) links.add("grade-9-kannada-" + slug + "-reviewed-grid-academic");
        }
        if (/^AI|Artificial Intelligence/i.test(portion.subject)) {
          const aiChapters: [string, string[]][] = [
            ["project", ["AI Reflection", "Project Cycle", "Ethics"]],
            ["data", ["Data Literacy"]], ["math", ["Math for AI"]],
            ["generative", ["Generative Artificial Intelligence"]],
            ["python", ["Python", "input and output", "Variables", "Flow of control", "Lists"]],
            ["communication", ["Communication Skills"]],
            ["self-management", ["Self-Management Skills"]],
            ["ict", ["Information and Communication Technology Skills"]],
            ["entrepreneurship", ["Entrepreneurship Skills"]], ["green", ["Green Skills"]],
          ];
          for (const [slug, aliases] of aiChapters)
            if (aliases.some(a => topic.toLowerCase().includes(a.toLowerCase())))
              links.add("grade-9-ai-" + slug + "-reviewed-grid-academic");
        }
        if (/Mathematics/i.test(portion.subject)) {
          const mathsChapters: [string, string[]][] = [
            ["number-systems", ["number systems"]], ["polynomials", ["polynomials"]],
            ["triangles", ["triangles"]], ["quadrilaterals", ["quadrilaterals"]],
            ["surface-area-volume", ["surface areas and volumes"]],
            ["coordinates", ["orienting yourself"]], ["circles", ["up and down"]],
            ["perimeter-area", ["measuring space"]], ["probability", ["introduction to probability"]],
            ["sequences", ["predicting what comes next"]], ["propositions", ["propositions and their converses"]],
            ["data", ["how quantities combine"]], ["two-variables", ["two variables one line"]],
          ];
          for (const [slug, aliases] of mathsChapters)
            if (aliases.some(a => normalTopic(topic).includes(normalTopic(a))))
              links.add("grade-9-maths-" + slug + "-reviewed-grid-academic");
        }
        const scienceChapters: [RegExp, string, string[]][] = [
          [/Biology/i, "biology-cell", ["fundamental unit of life"]],
          [/Biology/i, "biology-tissues", ["tissues in action"]],
          [/Biology/i, "biology-reproduction", ["reproduction: how life continues"]],
          [/Biology/i, "biology-classification", ["patterns in life"]],
          [/Chemistry/i, "chemistry-atoms-molecules", ["atoms and molecules", "atoms & molecules"]],
          [/Chemistry/i, "chemistry-atom", ["structure of atom"]],
          [/Chemistry/i, "chemistry-mixtures", ["exploration of mixtures"]],
          [/Physics/i, "physics-motion", ["motion"]],
          [/Physics/i, "physics-force", ["force and laws of motion"]],
          [/Physics/i, "physics-work-energy", ["work, energy and simple machines", "work,energy & simple machines"]],
          [/Physics/i, "physics-sound", ["sound"]],
        ];
        for (const [subject, slug, aliases] of scienceChapters)
          if (subject.test(portion.subject) && aliases.some(a => topic.toLowerCase().includes(a)))
            links.add("grade-9-" + slug + "-reviewed-grid-academic");
        if (/English/.test(portion.subject)) {
          const englishChapters: [string, string][] = [
            ["the sound of music", "sound-of-music"], ["a truly beautiful mind", "truly-beautiful-mind"],
            ["my childhood", "my-childhood"], ["reach for the top", "reach-for-the-top"],
            ["wind", "wind"], ["rain on the roof", "rain-on-the-roof"],
            ["a legend of the northland", "legend-northland"], ["on killing a tree", "on-killing-a-tree"],
            ["the adventures of toto", "adventures-of-toto"], ["the happy prince", "happy-prince"],
            ["the last leaf", "last-leaf"], ["the beggar", "beggar"],
          ];
          for (const [title, slug] of englishChapters)
            if (topic.toLowerCase().includes(title))
              links.add("grade-9-english-" + slug + "-reviewed-grid-academic");
        }
        if (/Hindi/.test(portion.subject)) {
          const hindiChapters: [string, string][] = [
            ["एवरेस्ट", "everest"], ["वैज्ञानिक चेतना", "raman"],
            ["तुम कब जाओगे", "guest"], ["दुःख का अधिकार", "sorrow"],
            ["नए इलाके", "new-areas"], ["खुशबू रचते हैं हाथ", "hands"],
            ["रैदास", "raidas"], ["रहीम", "rahim"], ["अग्निपथ", "agnipath"],
            ["गीत–अगीत", "song"], ["स्मृति", "memory"], ["निजी पुस्तकालय", "library"],
            ["गिल्लू", "gillu"], ["उनाकोटी", "unakoti"],
          ];
          for (const [title, slug] of hindiChapters)
            if (topic.includes(title))
              links.add("grade-9-hindi-" + slug + "-reviewed-grid-academic");
        }
        const text = normalTopic(topic);
        const languageLinks: [string, string][] = [
          ["एवरेस्ट", "hindi-everest"],
          ["वैज्ञानिक चेतना", "hindi-raman"],
          ["तुम कब जाओगे", "hindi-guest"],
          ["नए इलाके में", "hindi-hands"],
          ["खुशबू रचते हैं हाथ", "hindi-hands"],
          ["ಬೆಡಗಿನ ತಾಣ ಜಯಪುರ", "kannada-jayapura"],
          ["ಪ್ರಜಾನಿಷ್ಠೆ", "kannada-prajanishthe"],
          ["ಆದರ್ಶ ಶಿಕ್ಷಕ", "kannada-teacher"],
          ["ಜನಪದ ಕಲೆಗಳ", "kannada-folk"],
          ["ಹೇಮಂತ್", "kannada-winter"],
        ];
        for (const [title, slug] of languageLinks) {
          if (topic.includes(title))
            links.add("grade-9-" + slug + "-study-grid-academic");
        }
        for (const [slug, aliases] of guided) {
          const expectedSubject = slug.startsWith("english-")
            ? /english/i
            : ["perimeter-area", "probability", "sequences"].includes(slug)
              ? /mathematics/i
              : /science|physics|chemistry|biology/i;
          if (!expectedSubject.test(portion.subject)) continue;
          if (aliases.some((alias) => {
            const normalized = normalTopic(alias);
            return (" " + text + " ").includes(" " + normalized + " ");
          }))
            links.add("grade-9-" + slug + "-guided-academic");
        }
        for (const [slug, subject, aliases] of reviewedSocial) {
          if (subject.test(portion.subject) && aliases.some((alias) =>
            (" " + text + " ").includes(" " + normalTopic(alias) + " "),
          ))
            links.add("grade-9-" + slug + "-reviewed-grid-academic");
        }
        const matches = related
          .flatMap(([slug, aliases]) =>
            aliases
              .filter((alias) =>
                alias === "motion"
                  ? text === "motion"
                  : (" " + text + " ").includes(" " + normalTopic(alias) + " "),
              )
              .map((alias) => ({ slug, length: normalTopic(alias).length })),
          )
          .sort((a, b) => b.length - a.length);
        if (matches.length)
          links.add("grade-9-" + matches[0].slug + "-study-grid-academic");
      }
      portion.resources = [...links];
    }
  }
  schedule.ids = [
    ...new Set([
      ...schedule.ids,
      ...schedule.days.flatMap((day) =>
        day.portions.flatMap((p) => p.resources || []),
      ),
    ]),
  ];
}
