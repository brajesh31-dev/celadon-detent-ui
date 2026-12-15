# Component layout

Every published subpath has an independent folder:

```text
components/clay-press/
  index.js              Custom element and its state
  index.d.ts            Client-side type contract
  README.md             Component API and interaction
  demo.html             Isolated browser demonstration
  *.test.js             Targeted component tests
  assets/               Original art used only by this instrument
```

Some scenes keep SVG markup in a sibling `scene.js` or include the source model in an `art/` folder. There is no empty asset folder for a scene whose art is authored inline. Production files can reference `components/shared/` but should never import another instrument and quietly register it.

Use `catalog.json` for the gallery order. A package consumer can import the umbrella or a single subpath. Direct use can load the script from its component folder rather than the gallery. All ten standalone demo routes are independently linked.
