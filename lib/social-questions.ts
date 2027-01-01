import type { PracticeQuestion } from "./practice-data";

type Choice = [string, string[], number, string];
type Topic = {
  subject: string;
  topic: string;
  chapter: string;
  choices: Choice[];
  blank: [string, string, string];
  written: [string, string, string[]];
};

const topics: Topic[] = [
  {
    subject: "History", topic: "Early humans", chapter: "history-early-reviewed",
    choices: [
      ["A tool and bones are found in a layer disturbed by a later pit. What should an archaeologist check first?", ["Whether the finds belong to the same period", "Whether the tool has a modern name", "Whether all ancient people used writing", "Whether every bone came from the same species"], 0, "A disturbed layer may mix objects from different periods. Dating and context are needed before linking them."],
      ["Which evidence best supports early farming at a site?", ["Domesticated crop remains and storage structures", "A single undated stone flake", "A modern road beside the site", "A painting without a dated context"], 0, "Crop remains and storage structures together support an inference about food production and settlement."],
      ["What can a Harappan seal establish by itself?", ["That signs were used on the object", "The exact meaning of every sign", "The name of the ruler of every city", "That all trade was direct"], 0, "The script remains undeciphered. A seal provides evidence of signs, but its precise reading is uncertain."],
    ],
    blank: ["The small stone tool components associated with many Mesolithic communities are called ____.", "microliths", "Microliths could be fitted into larger tools."],
    written: ["Compare the evidence for settlement at Mehrgarh and Burzahom. Why should the sites not be treated as identical?", "Mehrgarh in present-day Pakistan provides evidence of early farming and houses. Burzahom in Kashmir is known for pit dwellings. Both show settlement, but their structures and local environments differ. Compare the dates and material evidence before generalising.", ["Identifies Mehrgarh and early farming", "Identifies Burzahom and pit dwellings", "Explains regional differences and evidence limits"]],
  },
  {
    subject: "History", topic: "State and society", chapter: "history-state-reviewed",
    choices: [
      ["An inscription describes a ruler's duties. What does it most directly show?", ["The ruler's stated ideals or instructions", "That every subject followed those instructions", "That all regions had identical laws", "That the ruler governed every part of India"], 0, "An inscription can record a public claim or instruction. Other evidence is needed to establish practice."],
      ["What does the Uttaramerur inscription help historians study?", ["Restricted selection for village committees", "Universal voting in all ancient kingdoms", "The invention of cuneiform", "The route of the Nile"], 0, "The Chola inscription describes qualifications and selection for committees. Eligibility was restricted."],
      ["An endowment was invested with weavers' guilds at Nashik. What does this suggest?", ["Some guilds performed financial functions", "Every guild was a state ministry", "All trade took place by sea", "Guilds never regulated craft work"], 0, "The Nashik cave inscription describes funds invested with weavers' guilds, evidence of their financial role in that setting."],
    ],
    blank: ["The ideal of a ruler claiming wide sovereignty is called chakravarti ____.", "samrat", "The title expressed an ideal of extensive sovereignty, whose actual reach varied."],
    written: ["Compare Ashoka's edicts and the Uttaramerur inscription as evidence about governance. Give one limitation of each.", "Ashoka's edicts communicate royal messages about dhamma and conduct, but reflect the ruler's public perspective. The Uttaramerur inscription describes qualifications and selection for village committees, but its restricted eligibility and local setting cannot represent all people or all states.", ["Identifies the subject of Ashoka's edicts", "Explains the local committee evidence at Uttaramerur", "Identifies a limitation of each source"]],
  },
  {
    subject: "Geography", topic: "Earth’s surface", chapter: "geography-surface-reviewed",
    choices: [
      ["Rainwater widens cracks in exposed rock, but the fragments stay in place. Which process is occurring?", ["Weathering", "River erosion", "Deposition", "Glacial transport"], 0, "Weathering breaks rock down in place. Erosion removes material from its location."],
      ["Two plates slide horizontally past one another. Which boundary is this?", ["Transform", "Divergent", "Convergent", "A river delta"], 0, "Transform boundaries involve lateral movement past each other."],
      ["A river cuts through the narrow neck of a meander, leaving the old bend isolated. What may form?", ["An oxbow lake", "A terminal moraine", "A sea arch", "A karst cave"], 0, "A cut-off meander can leave an oxbow lake. A moraine is glacial debris, while arches and karst caves have different origins."],
    ],
    blank: ["A sudden release of water from a glacial lake is a glacial lake outburst ____.", "flood", "A GLOF can send a rapid flood downstream, sometimes following a landslide or avalanche into the lake."],
    written: ["After prolonged rain, a road cut on a steep hillside fails. Explain the processes that increased landslide risk and propose two measures with different purposes.", "Rain can increase water pressure and weaken the slope. Cutting the hillside can remove support. Drainage or slope stabilisation can reduce instability, while monitoring and evacuation warnings can reduce exposure.", ["Connects prolonged rain to slope instability", "Explains the effect of cutting into the slope", "Distinguishes a stabilisation measure from a measure that reduces exposure"]],
  },
  {
    subject: "Geography", topic: "Atmosphere and climate", chapter: "geography-climate-reviewed",
    choices: [
      ["A mountain forces moist air upward. Why is rain more likely on its windward side?", ["The rising air cools and water vapour can condense", "The rising air warms and prevents condensation", "The mountain creates water vapour from rock", "Air pressure increases as the air rises"], 0, "As air rises and expands, it cools. If it reaches saturation, condensation can form cloud droplets."],
      ["Why can Chennai receive substantial rain in the cooler season?", ["Winds crossing the Bay of Bengal can pick up moisture", "All monsoon winds remain dry over the sea", "The southwest monsoon brings its peak rain to every region in December", "Coastal location prevents seasonal wind reversal"], 0, "Cooler-season winds can cross the Bay of Bengal, gain moisture and bring rain to the southeastern coast."],
      ["The textbook table lists 61.0 cm of July rain in Mumbai and 35.0 cm of November rain in Chennai. What is the difference between these values?", ["26.0 cm", "96.0 cm", "35.0 cm", "61.0 cm"], 0, "Subtract 35.0 from 61.0 to obtain 26.0 cm. The values describe different months, so they do not compare annual rainfall."],
    ],
    blank: ["Earth’s rotation causes the apparent deflection of moving air known as the ____ effect.", "Coriolis", "Moving air is deflected right in the Northern Hemisphere and left in the Southern Hemisphere."],
    written: ["Explain the seasonal reversal of monsoon winds over India and why the southeastern coast can still receive cooler-season rain.", "In summer, land heats faster than the ocean and seasonal pressure patterns help draw moist winds toward India. In the cooler season, land cools faster and winds often blow toward the sea. Winds crossing the Bay of Bengal can gain moisture and bring rain to the southeastern coast.", ["Explains summer differential heating and moist onshore flow", "Explains cooler-season reversal toward the sea", "Identifies moisture gained over the Bay of Bengal and rain on the southeastern coast"]],
  },
  {
    subject: "Geography", topic: "Life on Earth", chapter: "geography-life-reviewed",
    choices: [
      ["What distinguishes an ecosystem?", ["Interactions of organisms and physical surroundings", "A single latitude only", "An election boundary", "One species without surroundings"], 0, "An ecosystem includes living and non-living components."],
      ["Which biome commonly has very cold conditions and low vegetation?", ["Tundra", "Tropical rainforest", "Savanna", "Temperate deciduous forest"], 0, "Tundra has a short growing season and low-growing plants."],
      ["Which action can support conservation?", ["Protecting habitats with local participation", "Removing all vegetation", "Ignoring resource use", "Replacing every native species"], 0, "Habitat protection and sustainable use can support conservation."],
    ],
    blank: ["A broad region with characteristic climate and life is a ____.", "biome", "A biome may contain many ecosystems."],
    written: ["Explain one link between forest conservation and livelihoods.", "Communities may depend on forest products and employment. Sustainable harvest and local participation can support livelihoods while allowing habitats to recover.", ["Identifies a livelihood link", "Explains a conservation measure", "Connects long-term access to habitat health"]],
  },
  {
    subject: "Civics", topic: "Democracy", chapter: "civics-democracy-reviewed",
    choices: [
      ["A council spends public funds and publishes the accounts, but refuses to explain its decisions. Which principle is weakest?", ["Accountability", "Transparency of the accounts", "Popular sovereignty through voting", "Direct democracy"], 0, "Publishing accounts provides some transparency. Refusing to explain decisions weakens accountability."],
      ["Residents vote directly on a proposal for a new park. Which form of participation is this?", ["A referendum on a proposal", "Electing a representative", "Judicial review", "A legislative audit"], 0, "A referendum lets voters decide a specific proposal. Electing a representative delegates decisions."],
      ["Which action is an example of legislative scrutiny of the executive?", ["Members question ministers during Question Hour", "A court reviews a law", "A voter casts a secret ballot", "A council publishes a weather report"], 0, "Question Hour gives legislators a way to ask the government about its work."],
    ],
    blank: ["The 2005 law that allows requests for public information, subject to exceptions, is the ____ Act.", "Right to Information", "The RTI Act supports access to public information."],
    written: ["A town holds regular elections but bars criticism of its council. Explain why this weakens democracy and identify two safeguards.", "Regular elections offer a chance to choose representatives, but a ban on criticism prevents citizens from challenging decisions. Freedom of expression and independent judicial review can protect participation and constrain unlawful action.", ["Explains how the ban limits informed participation", "Identifies freedom of expression or another relevant right", "Explains a second safeguard such as independent courts or accountable institutions"]],
  },
  {
    subject: "Civics", topic: "Elections", chapter: "civics-elections-reviewed",
    choices: [
      ["Candidates receive 40, 35 and 25 votes. Under FPTP, what does the result show?", ["The candidate with 40 wins by plurality", "The candidate with 40 has an absolute majority", "A second round is always required", "All three receive equal seats"], 0, "The highest vote total wins under FPTP. Forty of 100 is 40%, below an absolute majority."],
      ["A voter has an identity card but is missing from the electoral roll. What is the key issue?", ["The card alone does not establish registration for that constituency", "The voter must be given a ballot on the card alone", "The voter can choose any constituency", "The card automatically changes the roll"], 0, "A voter must be registered on the applicable electoral roll. An identity document helps establish identity."],
      ["What does VVPAT allow a voter to verify briefly?", ["The printed record of the selected candidate", "The total votes already cast", "The next constituency boundary", "The party’s final seat share"], 0, "VVPAT displays a paper record for voter verification. It does not show the election result."],
    ],
    blank: ["Drawing or adjusting constituency boundaries is called ____.", "delimitation", "Delimitation concerns electoral boundaries."],
    written: ["A ruling party uses government vehicles to campaign. Explain how this threatens a fair election and describe two safeguards.", "Using public vehicles for a party campaign gives incumbents an advantage unavailable to opponents. Election rules and the Model Code of Conduct restrict misuse of official resources. Impartial monitoring and complaint procedures can help identify and address violations.", ["Explains the unfair advantage from public resources", "Identifies the Model Code or applicable election rules", "Explains monitoring or a complaint mechanism"]],
  },
  {
    subject: "Economics", topic: "Problem of choice", chapter: "economics-choice-reviewed",
    choices: [
      ["A student chooses a book over a game and a snack. The game is the next best choice. What is the opportunity cost?", ["The value of the game forgone", "The value of both rejected options added together", "Only the price of the book", "The value of the book chosen"], 0, "Opportunity cost is the value of the next best alternative forgone."],
      ["A garment maker replaces some handwork with sewing machines. Which factor is the machinery?", ["Capital", "Land", "Labour", "Technology as a method"], 0, "Machines are produced inputs used in production. Technology concerns methods and knowledge."],
      ["On the barley–wheat frontier, output moves from (75,40) to (100,0) kg. What is the cost of the extra barley?", ["40 kg of wheat", "25 kg of wheat", "25 kg of barley", "No wheat"], 0, "Wheat falls from 40 kg to 0 kg while barley rises by 25 kg. The forgone wheat is 40 kg."],
    ],
    blank: ["Limited resources relative to wants create ____.", "scarcity", "Scarcity makes choices necessary."],
    written: ["A town wants to improve access to a rural clinic. Compare how market, planned and mixed systems might allocate resources, and identify one welfare consideration.", "A market system relies mainly on private provision and prices, which may limit access for low-income patients. A planned system can direct resources to the clinic through public decisions. A mixed system can combine private provision with public funding or regulation. Access and affordability are welfare considerations.", ["Explains market allocation and an access limitation", "Explains public planning and resource allocation", "Explains the mixed approach and connects it to welfare"]],
  },
  {
    subject: "Economics", topic: "Price puzzle", chapter: "price-puzzle-reviewed",
    choices: [
      ["At a price, Qd = 38 kg and Qs = 6 kg. What is the shortage?", ["32 kg", "44 kg", "6 kg", "38 kg"], 0, "Excess demand is 38 − 6 = 32 kg."],
      ["What usually happens when supply falls and demand is unchanged?", ["Equilibrium price rises and quantity falls", "Price falls and quantity rises", "Both must remain fixed", "Demand automatically doubles"], 0, "A leftward supply shift raises price and lowers quantity in the usual model."],
      ["A binding price ceiling is set where?", ["Below equilibrium price", "Above equilibrium price", "At any quantity", "Only above every possible price"], 0, "A ceiling below equilibrium can create excess demand."],
    ],
    blank: ["When quantity demanded equals quantity supplied, the market is in ____.", "equilibrium", "Equilibrium is the intersection in the simple model."],
    written: ["Distinguish a movement along demand from a demand shift.", "A change in the good’s own price changes quantity demanded along a fixed curve. A change in income, tastes or a related price can shift demand at each price.", ["Identifies own-price movement", "Identifies another determinant", "Explains a shift at a given price"]],
  },
  {
    subject: "Civics", topic: "What Is Democracy? Why Democracy?", chapter: "civics-democracy-old-reviewed",
    choices: [
      ["Elected representatives propose a law, but an unelected military leader can veto every decision. Which democratic condition is missing?", ["Elected representatives hold final decision-making power", "The country has elected representatives", "The country has a lawmaking proposal", "The country has public officials"], 0, "Elections cannot ensure popular control when an unelected authority has the final say."],
      ["An election permits several parties, but opposition candidates cannot campaign. What is the main problem?", ["Voters lack a fair opportunity to hear competing choices", "The election has more than one party", "The voters have equal access to campaigns", "The election takes place regularly"], 0, "Genuine competition requires fair conditions for candidates and voters."],
      ["A council consults residents before changing a water policy. What is a possible benefit of consultation?", ["It can reveal mistakes and local needs", "It guarantees every resident will agree", "It eliminates the need for rights", "It makes all decisions immediate"], 0, "Consultation can improve decisions by revealing concerns, although it may take time."],
    ],
    blank: ["The principle that each adult citizen has one vote of equal value is political ____.", "equality", "Political equality means citizens have equal voting rights subject to eligibility."],
    written: ["Explain one argument for democratic consultation and one criticism of it. How can institutions help address the criticism?", "Consultation can reveal mistakes and make decisions more responsive. It may delay decisions. Clear procedures and opportunities for review can help institutions reach timely decisions while preserving participation.", ["Explains a benefit of consultation", "Identifies delay or another relevant criticism", "Connects a practical institutional safeguard to the criticism"]],
  },
];

export const socialQuestions: PracticeQuestion[] = topics.flatMap((t, i) => {
  const chapter = "grade-9-" + t.chapter + "-grid-academic";
  const common = { subject: t.subject, topic: t.topic, chapter, difficulty: "Standard" as const };
  return [
    ...t.choices.map(([prompt, options, correct, explanation], j) => {
      const offset = (i + j) % options.length;
      const ordered = [...options.slice(offset), ...options.slice(0, offset)];
      return {
        ...common, id: `grid-social-${i + 1}-mcq-${j + 1}`, prompt, options: ordered,
        answer: options[correct], explanation, type: "MCQ" as const,
      };
    }),
    {
      ...common, id: `grid-social-${i + 1}-blank`, prompt: t.blank[0],
      answer: t.blank[1], explanation: t.blank[2], options: [], type: "Fill in the blank" as const,
    },
    {
      ...common, id: `grid-social-${i + 1}-written`, prompt: t.written[0],
      answer: t.written[1], criteria: t.written[2], options: [], type: "Written response" as const,
      explanation: "Compare your response with the model and self-check criteria.",
    },
  ];
});
