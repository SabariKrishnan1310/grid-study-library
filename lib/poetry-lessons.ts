export type PoetryLesson = {
  title: string;
  chapter: string;
  examples: { paraphrase: string; device: string; effect: string }[];
};

export const poetryLessons: PoetryLesson[] = [
  {
    title: "Wind",
    chapter: "grade-9-english-wind-reviewed-grid-academic",
    examples: [
      { paraphrase: "The speaker asks the wind to behave gently.", device: "Personification", effect: "Addressing wind as a listener gives the speaker a conversational voice." },
      { paraphrase: "A weak flame dies while a strong flame grows.", device: "Contrast", effect: "The different responses suggest how preparation influences our response to adversity." },
    ],
  },
  {
    title: "Rain on the Roof",
    chapter: "grade-9-english-rain-on-the-roof-reviewed-grid-academic",
    examples: [
      { paraphrase: "Raindrops make a soft, repeated sound above the speaker.", device: "Imagery", effect: "Auditory imagery makes the peaceful setting audible to the reader." },
      { paraphrase: "The sound draws the speaker back to memories of his mother.", device: "Association", effect: "The present sensation becomes a bridge to a tender childhood memory." },
    ],
  },
  {
    title: "A Legend of the Northland",
    chapter: "grade-9-english-legend-northland-reviewed-grid-academic",
    examples: [
      { paraphrase: "The woman makes smaller cakes and still refuses to share.", device: "Repetition", effect: "The repeated action makes her unwillingness to give increasingly clear." },
      { paraphrase: "The woman becomes a woodpecker seeking food in trees.", device: "Transformation", effect: "The imagined change connects the consequence to her refusal of food." },
    ],
  },
  {
    title: "On Killing a Tree",
    chapter: "grade-9-english-on-killing-a-tree-reviewed-grid-academic",
    examples: [
      { paraphrase: "A tree grows slowly through its relationship with the earth.", device: "Imagery", effect: "The natural details make the tree’s long process of growth tangible." },
      { paraphrase: "A damaged trunk can heal while the roots remain alive.", device: "Contrast", effect: "The contrast between injury and recovery reveals the tree’s resilience." },
    ],
  },
];
