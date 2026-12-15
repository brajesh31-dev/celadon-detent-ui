# Glaze Samples

One-of-four selection presented as a timber carousel of original glazed ceramic tiles. Selecting a tile rotates the wheel along its shortest path to the brass index mark. The selected name and a description appear as text, so the palette does not rely on color alone.

Import `./index.js` then use `<cd-glaze-samples></cd-glaze-samples>`. The supported initial `value` values are `river-jade`, `iron-umber`, `dawn-slip`, and `rain-blue`. Invalid values display River Jade. Programmatic selection through `element.value` does not fire an event; direct user selection fires the composed `celadon-glaze-sample` event with `{value, sample}`.

Tap a tile or select it in the native radio group. The browser handles Arrow keys and Space, and the wheel snaps into place when reduced motion is preferred. The SVG art is self-contained. Open `demo.html` through the package’s local server for interaction testing.
