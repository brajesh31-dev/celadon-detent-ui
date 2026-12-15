# Drying Rack

Set the two ends of a workshop daylight window. Moving the controls shifts the brass stops and narrows or widens a strip of sunlight over the wood rack. Vessels outside the window return to their unlit clay finish. The SVG scene is original, drawn for this control, and uses no external images.

```html
<script type="module" src="./index.js"></script>
<cd-drying-rack start="9" end="16"></cd-drying-rack>
```

The hour bounds are 06:00–20:00, inclusive. Endpoints can meet but not cross. Native range inputs support touch, mouse, and the browser’s standard arrow and Home/End keys. Each announces a formatted hour. Stop and light motion is disabled under reduced motion.

The bubbling, composed `celadon-drying-rack` event fires upon user input, with `detail: {start, end, endpoint}`. The read-only `window` property returns normalized numeric hours. Updating attributes does not dispatch an event. The window is a same-day illustration, not an astronomical forecast.
