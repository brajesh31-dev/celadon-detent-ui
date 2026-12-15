# Glaze Valve

A two-state native switch and an equivalent button at the illustrated lever open or shut a workshop glaze station. Opening turns the jade handle, then sends a ribbon of glaze into the dip basin; closing cuts the flow and drains the basin back into the reservoir. The station illustration is original layered SVG, uses no network assets, and settles immediately with reduced motion.

Import `./index.js` then use `<cd-glaze-valve></cd-glaze-valve>`. For an initially open valve use the boolean `open` attribute. `element.open` reads or sets the state. User input fires the composed `celadon-glaze-valve` event with `{open: boolean, fill: 0 | 1}`. Programmatic changes update the scene without emitting user events.

The native switch uses Space; the illustrated lever uses Space or Enter and can be tapped. Filling is a visual metaphor, not a simulation of actual fluid or flow rates. Open `demo.html` via the package’s local server to try the control.
