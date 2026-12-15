# Tile Stack

A numeric stepper represented by eight distinct fired ceramic tiles. Add one and a tile drops onto the bench or the stack, taps against the tile below, and settles. Remove one and the top tile lifts away. Each tile has its own illustrated glaze and incised surface motif.

```html
<script type="module" src="./index.js"></script>
<cd-tile-stack count="3"></cd-tile-stack>
```

The numeric property and attribute are clamped to 0–8. Native buttons support pointer, touch, Space, and Enter; they remain focusable at a bound but their action stops there. The count is announced when changed. Both directions skip motion when reduced motion is enabled. Optional ambient feedback uses the project’s existing opt-in `sound` attribute.

User steps emit `celadon-tile-stack` as a bubbling, composed event, with `detail: {count, delta}`. Programmatic changes do not emit it.
