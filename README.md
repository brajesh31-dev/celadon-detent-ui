# Celadon Detent UI

![A pale green ceramic interval dial with a brass scale, exposed ratchet teeth and steel spring, set to 35 minutes](assets/dial-035.webp)

**Ten tactile Web Components for time and attention.** Turn the kiln-glazed dial, hear a series of optional clicks as the teeth move, and watch the brass catch seat into a five-minute stop. The other instruments cover focus sessions, stage sequences, deadlines, laps, quiet windows, and time budgets.

[Live gallery](https://brajesh31-dev.github.io/celadon-detent-ui/) · [Motion study](assets/motion-study.mp4) · [Component API](docs/API.md) · [Architecture](docs/ARCHITECTURE.md) · [Accessibility](docs/ACCESSIBILITY.md)

`Web Components` · `JavaScript modules` · `Keyboard + touch` · `Reduced motion` · `No runtime dependencies` · `MIT`

## Contents

1. [What makes it Celadon](#what-makes-it-celadon)
2. [Instruments](#instruments)
3. [Quick start](#quick-start)
4. [Wire a real interaction](#wire-a-real-interaction)
5. [Run the workshop locally](#run-the-workshop-locally)
6. [Documentation](#documentation)
7. [Distribution](#distribution)
8. [Limits and license](#limits-and-license)

## What makes it Celadon

The flagship dial borrows its movement from an exposed mechanical detent. The index follows the glaze under your pointer; the toothed edge travels against the spring; release gives way to a short rebound and a distinct settled state. The screen does not need a shower of particles to tell you what happened. The hardware is the feedback.

The reference film is a rendered close-up. The interactive component uses the same original material artwork at twelve selectable positions in loaded and seated states, with discrete detent clicks, a settle animation, and a native range input. It deliberately does **not** run a live 3D engine in every gallery card. No artwork loads from a third-party CDN. The film never auto-plays and the gallery starts muted.

## Instruments

| Instrument | Tag | Use it for |
|---|---|---|
| Interval Dial | `cd-interval-dial` | Set a duration from 5–60 minutes, then hand it to an app |
| Countdown | `cd-countdown` | Run one timed session, with pause, resume and reset |
| Focus Cycle | `cd-focus-cycle` | Set work and break lengths and explicitly switch phases |
| Stopwatch | `cd-stopwatch` | Measure elapsed time without relying on interval ticks |
| Lap Rail | `cd-lap-rail` | Record split and total times from a stopwatch or app |
| Quiet Hours | `cd-quiet-hours` | Define a same-day or overnight quiet window |
| Time Budget | `cd-time-budget` | Allocate minutes, undo allocations, and see overages |
| Deadline | `cd-deadline` | Track a local calendar date and time |
| Interval Chain | `cd-interval-chain` | Play an ordered list of timed stages with skip and stop |
| Checkpoint | `cd-checkpoint` | Maintain repeating check-ins and emit a checkpoint event |

## Quick start

Use the gallery’s static files or install the umbrella distribution where available. The [installation guide](docs/INSTALL.md) covers registry setup and bundlers. The component files are standards-based ES modules, so an application can also serve them directly without a build step:

```html
<script type="module" src="/vendor/celadon/components/interval-dial.js"></script>
<cd-interval-dial value="25"></cd-interval-dial>
```

Copy the `components/` directory together with the `assets/dial-*.webp` files. Keep their relative paths intact. Use an HTTP preview rather than opening the file directly with `file://`.

## Wire a real interaction

The dial has two distinct actions: release a selected stop, or press **Use interval** to hand it to another component. A selected interval never starts the receiving countdown automatically.

```js
import '@brajesh31-dev/celadon-detent-ui/interval-dial';
import '@brajesh31-dev/celadon-detent-ui/countdown';

const dial = document.querySelector('cd-interval-dial');
const countdown = document.querySelector('cd-countdown');
dial.addEventListener('celadon-interval', ({ detail: { minutes } }) => {
  countdown.setMinutes(minutes);
});
```

Use the [API guide](docs/API.md) for event payloads, state lifetimes and examples for quiet hours, budgets and lap splits.

## Run the workshop locally

```sh
npm ci
npm test
npm run check
npm start
```

Open `http://127.0.0.1:4173`. The server is for local development; publish only the curated static gallery on a production host. Local previews do not require a GitHub login, a database, or a registry token.

## Documentation

| Guide | Covers |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | Input paths, clocks, event wiring, artwork, trust boundaries and diagrams |
| [Component API](docs/API.md) | Tags, imports, events, outputs and constraints |
| [Install](docs/INSTALL.md) | GitHub Packages, browser files and troubleshooting |
| [Accessibility](docs/ACCESSIBILITY.md) | Keyboard paths, announcements, captions, touch and reduced motion |
| [Testing](docs/TESTING.md) | What to verify locally and against the deployed revision |
| [Art and motion](docs/ART_AND_MOTION.md) | Detent choreography, asset creation, audio, and gallery design |
| [Privacy and limitations](docs/PRIVACY.md) | What stays local and what the timers are not designed to do |
| [Release procedure](docs/RELEASING.md) | Evidence, archives, install verification and rollback |
| [Contributing](CONTRIBUTING.md) | Review requirements, commands, and one-file commits |
| [Support](SUPPORT.md) · [Security](SECURITY.md) | Where to request help or report a vulnerability privately |

## Distribution

The umbrella install is intended for GitHub Packages; component subpaths do not require separate package publications. GitHub Pages is the interactive gallery. When published, the GitHub Release can carry both browser-ready downloads and the npm-format archive. Public npm publishing is a separate owner step. Do not treat a source checkout as evidence that any registry version is available.

## Limits and license

Celadon is designed for local, interactive use in modern browsers, not for background alarms, safety-critical scheduling, payroll, or guaranteed cross-device synchronization. A page may be frozen or suspended by its browser or operating system. On resume, the clocks reconcile against their sources when the browser allows them to execute. Nothing is synced.

Copyright © 2026 Brajesh Kumar. Original code, documentation and artwork are available under the [MIT License](LICENSE). The optional rendered proof has its own provenance notes in [Art and motion](docs/ART_AND_MOTION.md).
