export const devices = ["Simile", "Metaphor", "Personification", "Alliteration", "Imagery"] as const;
export const poems = [{
  id: "morning-archive", title: "Morning Archive", attribution: "Original GRID practice poem",
  lines: [
    [{text:"The dawn ", device:"Imagery", note:"Dawn establishes a visible time and atmosphere."},{text:"spilled gold across the glass."}],
    [{text:"The windows ", device:"Personification", note:"Windows are given the human action of waking."},{text:"woke", device:"Personification", note:"Waking suggests a building coming alive."},{text:" to greet the day."}],
    [{text:"Soft silver", device:"Alliteration", note:"The repeated initial s sound creates a gentle rhythm."},{text:" settled on the silent stairs."}],
    [{text:"Each open book was a lantern", device:"Metaphor", note:"The book is described as a lantern, suggesting knowledge illuminates."},{text:" in the dark."}],
    [{text:"Our voices rose "},{text:"like birds",device:"Simile",note:"The comparison with birds suggests movement and freedom."},{text:" above the page."}]
  ]
}] as const;
