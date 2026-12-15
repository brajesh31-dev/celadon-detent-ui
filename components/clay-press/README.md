# Clay Press

A handmade screw press turns a progress value into a physical forming sequence: the handwheel turns, the die travels down, and the clay blank flattens. At completion the die clears the tray, which slides out with an eight-petal embossed design. Rewinding below completion brings back the raw blank.

```html
<script type="module" src="./components/clay-press/index.js"></script>
<cd-clay-press value="25"></cd-clay-press>
```

- Assign `element.value = 64` or the `value` attribute to drive the press with an external completion value. It is normalized to an integer between 0 and 100.
- The native range, Run press and Reset let someone interact directly. User-driven changes emit the bubbling/composed `cd-press` event with `{value, complete}`; programmatic changes do not.
- The slider exposes its percentage with `aria-valuetext`, a separate semantic progress element mirrors it, and the status tracks pressure and release without announcing every single percentage. Arrow keys, Home and End use the browser's normal range behavior. Reduced motion skips the automatic travel and release frames to the same final state.
- `art.py` defines the original press geometry, clay, tooling, and celadon tile. Render with Blender (2 CPU threads); the component packages only the optimized WebP plates in `assets/`. Workshop rendering output is not needed at runtime.
