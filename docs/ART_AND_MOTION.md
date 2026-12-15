# Art and motion

The Potter’s Yard is an original ceramic workshop. The art is generated locally from authored geometry, lighting, material equations and vector drawings. Reference sites inform the desired relationship between input and response, not the assets, character designs, code, or branding. No reference footage is shipped.

| Medium | Examples | Regeneration |
|---|---|---|
| Rendered stop plates | Last Firing, Throwing Wheel, Clay Press | Blender source next to each scene or in its art subfolder. Render the specified poses and encode to WebP. |
| Layered SVG | Glaze Valve, Swatch Carousel, Drying Rack, Tile Stack and Inspection Bench | Source in the component module or its scene helper; use local gradients, paths and state classes. |
| Scene props | Firing Queue, Batch Ledger | Original model-derived or vector props owned by their component folder. |

## Keep the consequence visible

1. Give the object a clear idle silhouette before adding texture.
2. Put the response in the object: move the actual gate, settle the actual tile, rotate the selected glaze, or reorder the pieces.
3. Check the start, contact and settled frames at the narrow gallery size. The sequence must read when played silently.
4. Preserve output semantics when motion is reduced or assets fail.
5. Never play sound before a deliberate user action. Take the same event path from the pointer and keyboard.

Rendered components should preload additional poses only when needed; avoid parallel high-resolution downloads on gallery entry. Limit the artwork budget in `scripts/verify.mjs`; do not put temporary PNG frames or Blender caches in the release.
