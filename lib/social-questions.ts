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
      ["Which find is material evidence of past human activity?", ["A stone tool in a dated layer", "A modern guess", "An undated fictional story", "A present-day opinion"], 0, "A tool and its archaeological context provide material evidence."],
      ["Which feature is commonly associated with the Mesolithic?", ["Microliths", "Iron railways", "Printed books", "Steam engines"], 0, "Microliths are small stone tools or components associated with many Mesolithic communities."],
      ["What can be concluded about the Harappan script?", ["It remains undeciphered", "Every inscription is translated", "It is modern Devanagari", "It proves all sites had one ruler"], 0, "Seals bear signs, but the script has not been deciphered."],
    ],
    blank: ["The river associated with ancient Egypt is the ____.", "Nile", "The Nile supported farming and settlement."],
    written: ["Explain two ways farming changed settlement patterns.", "Cultivation and herding could support more settled communities. Storage and permanent structures helped some groups remain in one place for longer.", ["Links food production to settlement", "Explains storage or permanent structures", "Recognises regional variation or gives a relevant example"]],
  },
  {
    subject: "History", topic: "State and society", chapter: "history-state-reviewed",
    choices: [
      ["Which term refers to an ideal of duty and ethical conduct in this context?", ["Dharma", "Microlith", "Monsoon", "Delimitation"], 0, "Dharma can express duty and right conduct in historical texts."],
      ["What was a shreni?", ["An association of merchants or artisans", "A type of rainfall", "A modern election", "A stone tool"], 0, "Guilds organised some craftspeople and merchants."],
      ["Which source can directly document a Chola local assembly?", ["An inscription", "A modern weather forecast", "A fictional map", "A fossil"], 0, "Inscriptions can record local administrative arrangements."],
    ],
    blank: ["The large territorial states known as ____ are associated with the sixth century BCE.", "mahajanapadas", "The mahajanapadas were larger kingdoms and republics."],
    written: ["Distinguish varna and jati.", "Varna is a broad textual classification. Jati refers to more specific social groups associated with communities and occupations. Actual arrangements varied across place and time.", ["Defines varna", "Defines jati", "Explains their distinction or historical variation"]],
  },
  {
    subject: "Geography", topic: "Earth’s surface", chapter: "geography-surface-reviewed",
    choices: [
      ["Which process breaks rock down in place?", ["Weathering", "Transport", "Deposition", "River diversion"], 0, "Weathering occurs in place; erosion removes material."],
      ["At which boundary do plates slide past one another?", ["Transform", "Divergent", "Convergent", "Depositional"], 0, "Transform boundaries involve lateral motion."],
      ["Which landform is commonly deposited by a glacier?", ["Moraine", "Sea arch", "Waterfall", "Stalactite"], 0, "A moraine consists of glacially deposited debris."],
    ],
    blank: ["A sudden release of water from a glacial lake is a glacial lake outburst ____.", "flood", "A GLOF can send a rapid flood downstream."],
    written: ["Explain how weathering and erosion differ using a hillside example.", "Roots can split rock in place through weathering. Runoff can carry loosened particles downslope by erosion. Deposition occurs where the water loses energy.", ["Defines weathering in place", "Defines erosion as removal and transport", "Uses an accurate linked example"]],
  },
  {
    subject: "Geography", topic: "Atmosphere and climate", chapter: "geography-climate-reviewed",
    choices: [
      ["Which layer contains most weather?", ["Troposphere", "Exosphere", "Thermosphere", "Mesosphere"], 0, "Most weather occurs in the troposphere."],
      ["Why does a southwest monsoon bring rain?", ["Moist air rises and cools", "All air loses water at sea", "The Earth stops rotating", "Land remains colder than all oceans"], 0, "Moist air can rise, cool and condense."],
      ["What does a carbon footprint estimate?", ["Direct and indirect greenhouse-gas emissions", "Only rainfall", "Only surface pressure", "The size of a cloud"], 0, "A footprint estimates emissions associated with activities."],
    ],
    blank: ["The apparent deflection of moving air due to Earth’s rotation is the ____ effect.", "Coriolis", "The deflection is rightward in the Northern Hemisphere and leftward in the Southern Hemisphere."],
    written: ["Explain the seasonal reversal of monsoon winds.", "Land heats and cools faster than ocean water. Summer pressure patterns draw moist air toward land. In cooler months, winds can reverse and flow from land toward sea.", ["Describes differential heating", "Explains summer moist flow", "Explains cooler-season reversal"]],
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
