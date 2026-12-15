# Accessibility and alternative interactions

The artwork and semantic controls share state. Artwork does not replace input semantics: a switch is a native checkbox path, a selection uses native radios, and supported scenes also expose an illustrated click surface. Labels and live results report the true setting without requiring color, animation or sound.

| Interaction | Keyboard or non-drag alternative |
|---|---|
| Fire the kiln | Focus the illustrated latch or the plain Fire button, then press Enter. Pause and Reset are available during a firing. |
| Throwing wheel | Focus the range and use arrows, Home, or End. Use duration sends the value to the gallery’s countdown without starting it. |
| Glaze valve and swatches | Space for the valve; arrow keys for the radio group. |
| Drying Rack | Tab to each endpoint, then move it independently using native range keys. |
| Tile Stack | Use the labeled increment/decrement buttons with Space or Enter. |
| Inspection Bench | Tab to each independent checklist item. The same done state is reported textually. |
| Clay Press | Use the range or Run press; the progress readout mirrors the scene. |
| Firing Queue | Select a piece and use the Move buttons or supported queue arrow keys without dragging. |
| Batch Ledger | Use the native date field and standard date picker with visible label and validity rules. |

Reduced motion moves to the equivalent settled scene without the long release sequence or significant camera motion. No sound is needed to act on a result. Live regions are used for useful state changes rather than every animation frame or stopwatch tick.

Before publishing, test at a narrow viewport and with browser zoom, check focus rings, keyboard-only completion, touch targets and the no-motion path. Test with a screen reader separately; a green automated task is not a conformance claim.
