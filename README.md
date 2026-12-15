# Celadon Detent UI · The Potter’s Yard

![Last Firing shows an open iron door, terracotta bricks and a green tile on a small tray](components/countdown/assets/kiln-22.webp)

**Ten useful controls, staged as miniature scenes in a pottery workshop.** The brick kiln completes a countdown. A throwing wheel changes a duration by shaping a taller piece. On the firing track, moving a ceramic piece changes the real queue. These are functioning Web Components, not animations in front of unused form fields.

[Gallery](https://brajesh31-dev.github.io/celadon-detent-ui/) · [Component API](docs/API.md) · [Architecture](docs/ARCHITECTURE.md) · [Art and motion](docs/ART_AND_MOTION.md) · [Accessibility](docs/ACCESSIBILITY.md)

> Release status is independent of this source. Check the GitHub Release, package registry and deployed revision for availability.

## Contents

1. [What makes the yard work](#what-makes-the-yard-work)
2. [Ten instruments](#ten-instruments)
3. [Try or install it](#try-or-install-it)
4. [Use the wheel to set the kiln](#use-the-wheel-to-set-the-kiln)
5. [Repository layout](#repository-layout)
6. [Tests and release](#tests-and-release)
7. [License and limits](#license-and-limits)

## What makes the yard work

The same state drives artwork and input. At Last Firing’s zero, the exposed latch lifts before the iron door swings, then a carved tile rolls from the firebox. That sequence is the completion indicator. Each control has a different job, its own set, and a state change you can see. Native controls expose that same state without requiring art, animation, audio, or drag.

The gallery loads modules as they approach the viewport. Rendered scenes use local WebP plates to avoid booting ten 3D renderers. The original illustrated scenes use layered SVG. Runtime assets do not depend on an external service. Sound, where available, is opt-in.

## Ten instruments

| Scene | Control type | Module |
|---|---|---|
| Last Firing | Countdown | [countdown](components/countdown/README.md) |
| Throwing Wheel | Duration dial | [interval-dial](components/interval-dial/README.md) |
| Glaze Valve | On/off switch | [glaze-valve](components/glaze-valve/README.md) |
| Swatch Carousel | One of several choices | [glaze-samples](components/glaze-samples/README.md) |
| Drying Rack | Two-ended time range | [drying-rack](components/drying-rack/README.md) |
| Tile Stack | Numeric stepper | [tile-stack](components/tile-stack/README.md) |
| Inspection Bench | Multiple selections | [inspection-bench](components/inspection-bench/README.md) |
| Clay Press | Progress indicator | [clay-press](components/clay-press/README.md) |
| Firing Queue | Reorderable list | [firing-queue](components/firing-queue/README.md) |
| Batch Ledger | Date picker | [batch-ledger](components/batch-ledger/README.md) |

## Try or install it

```sh
npm ci
npm start
```

Use Node 22 or newer and open the local address it prints. Every gallery card has a standalone demo link. The approved standalone kiln demo can also be opened directly as a self-contained HTML file. Other demos use local modules and should be opened over a web server. No account is needed to run the gallery. For direct browser use, npm-format archives, or GitHub Packages, use the [install guide](docs/INSTALL.md).

## Use the wheel to set the kiln

```html
<script type="module" src="./components/countdown/index.js"></script>
<script type="module" src="./components/interval-dial/index.js"></script>
<cd-countdown></cd-countdown>
<cd-interval-dial value="35"></cd-interval-dial>
<script type="module">
  const wheel = document.querySelector('cd-interval-dial');
  const kiln = document.querySelector('cd-countdown');
  wheel.addEventListener('celadon-interval', ({detail}) => kiln.setMinutes(detail.minutes));
</script>
```

The selected duration prepares the timer without starting it. The user still chooses when to fire. Importing just the wheel registers only the wheel. Importing the umbrella entry registers everything.

## Repository layout

```text
components/<instrument>/
  index.js              Implementation
  index.d.ts            Type declaration
  README.md             Usage and interaction notes
  demo.html             Standalone demonstration
  *.test.js             Focused verification
  assets/               Original artwork, when stored separately
components/shared/      Domain and browser utilities
docs/                    Architecture, decisions, safety and release evidence
```

See the [file checklist](docs/CHECKLIST.md) and [component layout](docs/COMPONENT_LAYOUT.md) before introducing a new file category. Keep meaningful artwork and test files with their owners; share only the utilities that are actually reused.

## Tests and release

```sh
npm test
npm run check
npx playwright install chromium
npm run test:browser
```

See [Testing](docs/TESTING.md) for coverage and [Releasing](docs/RELEASING.md) for exact-commit requirements. GitHub Packages is the umbrella install; the ten import paths do not require separate packages. Public npm is the maintainer’s separate publication step. [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Private security reporting](SECURITY.md).

## License and limits

Copyright © 2026 Brajesh Kumar. [MIT license](LICENSE). Celadon runs locally in the page, with no account or telemetry. The time controls are not safety-critical alarms and are subject to browser suspension. See [Privacy](docs/PRIVACY.md) for data behavior and the [art guide](docs/ART_AND_MOTION.md) for provenance.
