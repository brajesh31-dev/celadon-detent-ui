# Firing Queue

Four miniature rail carts carry a river bottle, oxide bowl, incense tile and cobalt cup. Drag a cart to another station or select it and use **Earlier / Later**. Arrow keys move a focused cart in one step; Home and End move it to either end. The first cart is the next piece into the kiln. Its physical position changes with the actual list order, then the wheels settle.

```html
<script type="module" src="./index.js"></script>
<cd-firing-queue></cd-firing-queue>
```

- **Public API:** `order` returns a copy. `setOrder(ids)` accepts all four unique piece IDs and returns whether the order changed. `moveTo(id, index)` clamps to the start/end. `celadon-queue-change` bubbles and is composed with `detail.order`.
- **Input:** Only the cart buttons capture a pointer; the surrounding page scrolls normally. A canceled pointer action does not move the cart. The list's DOM order tracks kiln order, focused carts stay focused, and completed moves have a polite announcement.
- **Motion:** Repositioning animates only after a committed edit. Reduced-motion users get a direct state change. Optional `sound` uses the shared opt-in strike.
- **Artwork:** Original procedural pottery, oak, fasteners and hand-cut carts. Native CSS creates the two-sided iron track and rails. Sources and local compressed assets are included; no remote downloads.

[Standalone demo](demo.html). Re-render from this folder with `mkdir -p /tmp/queue-art; blender -b -t 2 -P art/render.py -- /tmp/queue-art queue` and convert the four PNGs to WebP in `assets/`.
