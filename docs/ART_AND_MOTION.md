# Art and motion

The instrument was designed around three contrasting materials: fired green porcelain, dark enamel, and machined brass. The ceramic carries small irregular networks in its glaze; the engraved scale and ratchet are hardware, not a generic loading halo. The separate orange witness is a fixed contrast accent, not the only indication of the locked state.

## The four beats

| Beat | Approved film | Interactive gallery |
|---|---|---|
| Grip | Contact stays on the edge of the ceramic wheel | A primary pointer captures the rim; keyboard users enter the native slider |
| Wind | Teeth pass the spring and the index follows the wheel | A stop image changes on each five-minute increment, with optional ticks |
| Catch | The mechanism rebounds after slight overshoot | The selected plate settles with a short transform; truly free rotation is not simulated in the library |
| Lock | The readout reaches 35 and the brass catch is seated | Text identifies the chosen duration and optional lower click confirms release |

The motion demonstrates cause before effect. Do not brighten the entire card, move the surrounding layout, or require audio to identify a successful selection. New effects should be visible at a normal gallery size and should not alter the range’s semantics.

## Asset provenance and regeneration

The dial plates are original procedural meshes, shaders, and lighting, rendered with Blender and converted to WebP. The demonstration is an original rendered motion study with synthesized clicks and generated type labels. It does not use image or video clips from the design references. No external fonts are fetched by the gallery; the video burns in system/renderer typography and does not redistribute font files. The supporting render script is not a browser dependency.

Run `blender -b --factory-startup -P scripts/render-art.py` in a temporary work directory to render the seated positions. Repeat with `-- load` to render the compressed spring plates. Convert each `detents/NNN.png` to a 95–100%-dimension WebP at roughly quality 79 and compare it with the matching displayed number and scale before replacing it. Keep the 24-plate library budget below 560 kB. Do not embed a live Blender render, reference-video frames, or third-party imagery in the package.
