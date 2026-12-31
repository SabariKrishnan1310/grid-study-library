# OmniStudio diagram production

The Python standard-library compiler in `scripts/omnistudio/` adapts the
supplied OmniStudio reference. It supports graph, real 2×2 eigensystem,
triangle and simply supported beam illustrations. The parser uses a restricted
expression grammar. It never evaluates Python source.

Run `npm run test:omnistudio` for the reference tests and added regression
checks. The tests cover expression precedence and invalid domains, degenerate
triangles, repeated eigenvalues, beam equilibrium with a counterclockwise
couple, and SVG parsing.

Preview a specification without writing files:

```sh
python3 scripts/omnistudio/compile_diagram.py scripts/omnistudio/examples/quadratic-graph.json
```

Use `--write` to create a standalone SVG and its metadata in
`public/media/`. Choose a new slug for each diagram. Existing files are
protected by exclusive creation. The example graph is displayed in Formula
Atlas and uses the print-sheet palette. Use the SVG as an image in Markdown
with meaningful alternative text and a caption.

The graph samples a finite interval and may miss discontinuities between sample
points. Review plots, units, labels and assumptions before publication.
The beam solver models point forces and couples on a simply supported beam.
The animated mode supplies CSS animation and hydrated mode supplies metadata.
Neither mode provides an interactive solver. Published diagrams use frozen
mode and remain readable in print.
