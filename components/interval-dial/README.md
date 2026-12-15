# Throwing Wheel · Interval Dial

Turn a miniature throwing wheel to set 5–60 minutes, in five-minute steps. The pot opens and its walls rise as the setting increases. The wheel, raw clay, scrap, inlaid assets, bench and tooling are original procedural artwork.

- **Tag:** `<cd-interval-dial>`; import `@brajesh31-dev/celadon-detent-ui/interval-dial`.
- **Attribute:** `value` sets the initial minutes, rounded and clamped to the available stops.
- **Methods:** `setValue(minutes)` changes the selection without committing it. `seat()` announces the selected duration; it does not start neighboring instruments.
- **Events:** `celadon-detent` fires when the user releases a stop or commits slider input, with `detail.minutes`. `celadon-interval` fires only when Use duration is pressed, also with `detail.minutes`; the gallery routes it to Last Firing.
- **Input:** Rotate the actual wheel or use the native duration slider. A canceled pointer drag restores its start value. The keyboard path exposes minutes and the current shaping beat.
- **Artwork:** Twelve original WebP poses share one camera. Offscreen galleries don’t mount the component until near view. Within the component only the current plate is loaded at rest.
- **Standalone:** [demo.html](demo.html).
