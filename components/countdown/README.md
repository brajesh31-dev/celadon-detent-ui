# Last Firing · Countdown

A miniature brick kiln visualizes elapsed time. The fired object appears only on actual countdown completion. The vents go from dark to amber, then the side latch lifts before the iron door swings away. The rail delivers an eight-petal celadon tile. Reduced motion reveals the final frame without the paced sequence or camera push.

- **Tag:** `<cd-countdown>`
- **Import:** `@brajesh31-dev/celadon-detent-ui/countdown`
- **Public method:** `setMinutes(minutes)` sets and prepares (it doesn’t start) a duration of 1–120 minutes.
- **Event:** `celadon-complete` bubbles and is composed with `detail.seconds`, after the visual sequence or immediately with reduced motion.
- **Interaction:** Press the drawn latch or the explicit Fire button; pause freezes the clock and heat, reset restores the cold plate. Sound is opt-in and synthesized locally.
- **Assets:** Twenty-three original rendered WebP plates in `assets/`. Every plate stays at the same scene scale; only pose and heat change. The scene initially loads one plate and warms the others on interaction. No external requests.
- **Standalone demo:** [demo.html](demo.html) is the approved private stage reference and runs without a build step.
