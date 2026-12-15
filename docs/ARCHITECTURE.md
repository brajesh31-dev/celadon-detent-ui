# Architecture · The Potter’s Yard

The library is ten independently importable Web Components with no runtime dependencies. The gallery is a separate client: it lays out the scenes, loads components on demand, and routes the wheel’s explicit duration selection to the kiln. The npm artifact excludes source art tooling, gallery-only demo HTML, tests and work-in-progress renders.

```mermaid
flowchart LR
  I[Native inputs or visible miniature props] --> M[Component state]
  M --> A[Readout, validation and accessible events]
  M --> V[Timed SVG layers or rendered pose plates]
  M --> S[Optional user-activated sound]
  A --> H[Host integration]
  H --> M
```

## Ownership and boundaries

| Layer | Responsibilities |
|---|---|
| `components/<id>/` | Custom element, types, original local art when needed, demos and component tests |
| `components/shared/` | A small Shadow DOM base, value formatting, projection helpers and synthesized clicks |
| `index.js` | Umbrella module for consumers who want all registrations |
| `index.html`, `gallery.js` | Explicit component catalog and intersection-based module loading |
| `scripts/stage.mjs` | Copy only public browser files and stamp their revision |
| `scripts/verify.mjs` | Check separate folders, exact exports, package assets and byte budgets |

No component imports another instrument. The app can route composed events at its boundary. For example, applying a range with the wheel prepares the kiln but does not start it. Inputs are validated/clamped in their component, and the state remains available whether the image loaded or reduced motion is on.

## Scene transitions

The kiln updates against a monotonic time source during a run. Pressing Pause saves the time remaining and freezes heat. At zero it releases the latch, swings the door, moves the piece, then emits completion. Reset cancels both its countdown and its post-countdown frame loop.

```mermaid
stateDiagram-v2
  [*] --> Cold
  Cold --> Heating: Start from kiln or button
  Heating --> Paused: Pause
  Paused --> Heating: Resume
  Heating --> Unlatching: Remaining time reaches zero
  Unlatching --> FiringComplete: Door and trolley settle
  FiringComplete --> Cold: Reset
  Paused --> Cold: Reset
  Heating --> Cold: Reset
```

Other scenes follow their actual domain state. An exclusive selection rotates its sample into view, a checklist tracks independent pieces, and reordering changes the real sequence (not just the arrangement of decorative images). Readouts and controls remain the semantic fallback. Idle controls should not run continuous RAF loops. Rich art is not an excuse to load the entire collection on a phone.
