# Science diagrams

Search for a diagram that directly explains the topic. Prefer OpenStax or
Wikimedia Commons images with clear labels and explicit reusable licenses.
Inspect the original image and its source page before adding it. Record the
creator, source, license link and whether the image was changed in
`content/science-diagrams.json`. Store the image in `public/media/` and map the
chapter title in `scripts/science-diagrams.mjs`.

The reader, generated HTML and PDF use the same credited assets. The Markdown
export includes links to the images and their credits. Original archived
school PDFs remain unchanged. Generated GRID science illustrations are removed
from the rendered study guides in favour of the sourced images. A topic with
no matching source receives no replacement illustration.

Run `npm run content:check` and `node --test tests/*.test.mjs`. The source test
checks image hashes and attribution metadata. Inspect the full-size figure
and printed output for readable labels. Check the scientific explanations and
answers against the prescribed textbook and worksheets separately.
