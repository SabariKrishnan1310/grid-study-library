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
      ["Which principle limits arbitrary government action?", ["Rule of law", "Unlimited executive power", "Hereditary privilege", "Secret lawmaking"], 0, "Public authorities are subject to law."],
      ["What is transparency?", ["Access to relevant information about decisions", "A ban on questions", "One party always winning", "The absence of records"], 0, "Transparency enables people to examine public decisions."],
      ["Which example is direct participation?", ["Voting on a referendum", "Electing a representative to decide later", "A judge interpreting a law", "A minister implementing a policy"], 0, "A referendum asks voters to decide a specific proposal."],
    ],
    blank: ["A government formed by an alliance of parties is a ____ government.", "coalition", "A coalition brings parties together to govern."],
    written: ["Explain why elections alone do not guarantee democracy.", "Elections must offer genuine choice. Rights, rule of law and independent oversight protect participation and constrain power between elections.", ["Explains genuine electoral choice", "Names rights or rule of law", "Explains accountability between elections"]],
  },
  {
    subject: "Civics", topic: "Elections", chapter: "civics-elections-reviewed",
    choices: [
      ["In FPTP, who wins a constituency?", ["The candidate with the most votes", "Every candidate above 50%", "The oldest candidate", "The candidate with the least votes"], 0, "A plurality can win even without an absolute majority."],
      ["What is an electoral roll?", ["A list of registered voters", "A list of all laws", "A party manifesto", "A count of seats only"], 0, "The roll identifies registered voters."],
      ["What does VVPAT support?", ["Voter verification of a paper record", "Automatic party registration", "Delimitation of boundaries", "Counting census households"], 0, "VVPAT provides a visible paper verification record."],
    ],
    blank: ["Drawing or adjusting constituency boundaries is called ____.", "delimitation", "Delimitation concerns electoral boundaries."],
    written: ["Explain how secret voting and transparent counting support fair elections.", "A secret ballot protects voters from pressure over their choice. Transparent counting allows results to be checked. Both support trust in the process.", ["Explains secrecy and freedom of choice", "Explains verification of counting", "Connects both to fairness or trust"]],
  },
  {
    subject: "Economics", topic: "Problem of choice", chapter: "economics-choice-reviewed",
    choices: [
      ["What is the opportunity cost of a choice?", ["Value of the next best alternative forgone", "Sum of all rejected options", "Only the price paid", "Every resource in the economy"], 0, "Opportunity cost refers to the next best alternative."],
      ["Which input is produced capital?", ["A bakery oven", "Natural soil", "A worker’s effort", "A river"], 0, "An oven is a produced input used in production."],
      ["Moving along a PPC gains 25 kg barley and loses 20 kg wheat. What is the opportunity cost?", ["20 kg wheat", "25 kg wheat", "45 kg barley", "No cost"], 0, "The forgone output is 20 kg of wheat."],
    ],
    blank: ["Limited resources relative to wants create ____.", "scarcity", "Scarcity makes choices necessary."],
    written: ["Compare market, planned and mixed economies.", "Markets rely mainly on private decisions and prices. Planning directs major decisions centrally. Mixed systems combine market activity with public decisions and regulation.", ["Describes market decisions", "Describes central planning", "Explains the combination in a mixed system"]],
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
