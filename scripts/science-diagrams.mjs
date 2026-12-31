import fs from "node:fs";

const diagrams = JSON.parse(fs.readFileSync(new URL("../content/science-diagrams.json", import.meta.url), "utf8"));
const byId = new Map(diagrams.map(d => [d.id, d]));
const escape = s => String(s).replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");

// Match only topics for which the image directly teaches a relevant concept.
// Original school PDFs and archived source material retain their original print form.
function selectedDiagrams(chapter) {
  if (chapter.archive || chapter.pdfOnly || !/^(science|biology|chemistry|physics|advanced science.*)$/i.test(chapter.subject)) return [];
  const title = chapter.title.toLowerCase();
  const rules = [
    [/fundamental unit of life|\bcell\b|cell structure/, ["animal-cell","plant-cell","mitochondrion"]],
    [/tissues?/, ["plant-tissues","neuron"]],
    [/reproduction|cell division/, ["mitosis","embryo"]],
    [/microscop/, ["plant-cell","animal-cell"]],
    [/biotechnology/, ["plant-cell"]],
    [/structure of (the )?atom|atomic structure|\batom\b/, ["atom-symbol"]],
    [/atoms? and molecules|atoms? & molecules/, ["molecule","atom-symbol"]],
    [/bonding/, ["bonding","molecule"]],
    [/mixtures|separation/, ["mixtures"]],
    [/force|newton/, ["forces"]],
    [/motion/, ["velocity"]],
    [/sound|waves?/, ["waves"]],
    [/biogeochemical|earth as a system|earth cycles/, ["water-cycle","carbon-cycle","nitrogen-cycle"]],
    [/measurement|physical quantities/, ["units"]],
    [/states of matter|matter in our surroundings/, ["states"]],
    [/classification|diversity/, ["classification"]],
    [/work|energy/, ["energy"]],
    [/photosynthesis/, ["photosynthesis","chloroplast"]],
    [/nutrition|digest/, ["digestive"]],
  ];
  // Osmosis is a membrane process, so it is not a substitute for separation.
  const matched = rules.find(([pattern]) => pattern.test(title));
  const ids = matched ? matched[1].filter(id => id !== "osmosis" || /osmosis|diffusion/.test(title)) : [];
  if (/osmosis|diffusion/.test(title)) ids.push("osmosis");
  return [...new Set(ids)].map(id => byId.get(id)).filter(Boolean);
}

export function scienceReading(html, chapter, base = "") {
  if (chapter.archive || chapter.pdfOnly || !/^(science|biology|chemistry|physics|advanced science.*)$/i.test(chapter.subject)) return html;
  const selected = selectedDiagrams(chapter);
  const generatedImage = /(?:grid-science-|grid-supplement-science-|grid-guide-|study-figure-|grade-9-[^" ]+-study\.svg)/i;
  html = html.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, block => generatedImage.test(block) ? "" : block);
  html = html.replace(/<p>\s*<img\b[^>]*>\s*<\/p>/gi, block => generatedImage.test(block) ? "" : block);
  html = html.replace(/<h[234]>\s*(?:Visual model|Study model|Visual reference)\s*<\/h[234]>(?=\s*<h[234]>)/gi, "");
  const figures = selected.map(d => {
    if (!d) return "";
    return '<figure class="sourced-science-figure"><img ' + (d.width ? 'width="' + d.width + '" height="' + d.height + '" ' : '') + 'loading="lazy" src="' + escape(base + "/media/" + d.file) +
      '" alt="' + escape(d.title) + '"/><figcaption><strong>' + escape(d.title) +
      '</strong><span>Image · <a href="' + escape(d.source) + '">' + escape(d.author) +
      '</a> · <a href="' + escape(d.licenseUrl) + '">' + escape(d.license) +
      '</a> · unchanged · <a href="' + escape(base + "/media/" + d.file) + '" target="_blank" rel="noopener noreferrer">View full size</a></span></figcaption></figure>';
  }).join("");
  return figures ? '<section class="science-visuals" aria-label="Sourced science diagrams">' + figures + '</section>' + html : html;
}

export function scienceMarkdown(content, chapter, base = "") {
  if (chapter.archive || chapter.pdfOnly || !/^(science|biology|chemistry|physics|advanced science.*)$/i.test(chapter.subject)) return content;
  const generatedImage = /(?:grid-science-|grid-supplement-science-|grid-guide-|study-figure-|grade-9-[^" ]+-study\.svg)/i;
  content = content.replace(/<figure\b[^>]*>[\s\S]*?<\/figure>/gi, block => generatedImage.test(block) ? "" : block);
  content = content.replace(/!\[[^\]]*\]\([^\n)]*\)/g, block => generatedImage.test(block) ? "" : block);
  content = content.replace(/^#{2,4} (?:Visual model|Study model|Visual reference)\s*(?=#{2,4} )/gmi, "");
  const credits = selectedDiagrams(chapter).map(d =>
    '![' + d.title + '](' + base + '/media/' + d.file + ')\n\nImage · [' + d.author + '](' + d.source + ') · [' + d.license + '](' + d.licenseUrl + ') · unchanged'
  ).join("\n\n");
  return credits ? "## Sourced science diagrams\n\n" + credits + "\n\n" + content : content;
}
