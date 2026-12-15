# Architecture

Celadon is an ES-module library and a separately deployable static gallery. The application does not require a server API, account, secrets, or runtime dependencies. It keeps browser-specific behavior at the edges so the time and validation rules can be exercised in Node without a simulated DOM.

## Module map

| Layer | Entry points | Responsibility |
|---|---|---|
| Domain | `components/model.js` | Detent clamping, formatting, time windows, interval parsing, budget and lap calculations |
| Browser primitives | `components/core.js` | Shadow roots, common tokens, events, cancellation of ticking loops, optional synthesized audio |
| Instruments | One module per public tag | Input validation, stable accessible controls, interaction and rendering |
| Gallery | `index.html`, `gallery.css`, `gallery.js` | Discoverability, layout, and wiring independent instruments together |
| Art | `assets/`, `scripts/render-art.py` | Local image plates; Blender is required only to regenerate the assets |
| Distribution | `package.json`, `index.js`, `index.d.ts` | Umbrella package and opt-in imports per component |

```mermaid
flowchart LR
    P[Pointer, keyboard or touch] --> C[Native controls and dial drag]
    C --> M[Pure model rules]
    M --> S[Component state in memory]
    S --> R[DOM, imagery and opt-in sound]
    S --> E[Composed event]
    E --> H[Host page integrations]
    H --> D[Countdown or lap rail]
```

## Dial state machine

Pointer motion is measured relative to the illustrated rotor axis. Consecutive angles are unwrapped before accumulating movement, so crossing the arithmetic boundary does not jump to a different stop. The same five-minute rounding is used by the drag and native range. Only one active pointer is accepted. Pointer capture keeps the drag active while moving outside the image. A canceled gesture restores the prior stop and emits no commit. On release the visual settle effect and status confirm the selected duration.

```mermaid
stateDiagram-v2
    [*] --> Ready
    Ready --> Winding: primary pointer down
    Winding --> Winding: angle crosses a five minute boundary
    Winding --> Ready: input canceled
    Winding --> Seated: release
    Ready --> Seated: native input change
    Seated --> Seated: Use interval / emit selected minutes
    Seated --> Winding: new drag
```

The packaged component swaps lightweight WebP illustrations at exact five-minute states, uses a short CSS seat animation, and synthesizes brief clicks after explicit opt-in. It does not replay or seek the film as a control. The media clip documents the intended choreography; it is not a runtime dependency.

## Time sources and lifecycle

Countdowns, deadlines, and ordered interval chains compare absolute target timestamps to the current wall clock; they do not subtract one on each browser interval. The stopwatch and repeating check-in use monotonic elapsed time. Browser timers only request a refresh. The chain advances against the previous scheduled end, so a late callback does not shift the entire schedule. The upper bound of twenty stages prevents unbounded catch-up.

Disconnecting a component cancels its timer. Reconnecting a running stopwatch or countdown reconciles its stored targets. Checkpoint cadence instead ends when its element leaves the document. No global polling runs at gallery idle. The optional audio context follows browser user-activation rules.

## Integration boundaries

Components communicate via composed DOM events, not references to each other. The gallery chooses to route interval selection into Countdown and lap marks into Lap Rail. An integration can use those events for entirely different behavior. No private data should be forwarded from a composed event without the host application’s own design and consent.

The release archive only contains reusable modules, declarations and dial images. The film, test infrastructure and gallery page are standalone artifacts. Deployment copies an explicit set of files instead of publishing the working tree.
