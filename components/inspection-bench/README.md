# Inspection Bench

A walnut inspection tray holds four distinct fired specimens. A saucer tilts into raking light, a brass straightedge drops to a test tile, a stamp specimen turns over to show its mark, and a thin brass gauge slides to a bowl rim. The shop seal only appears while all four boxes are checked. Each selection reverses on uncheck.

```html
<script type="module" src="./components/inspection-bench/index.js"></script>
<cd-inspection-bench></cd-inspection-bench>
```

- `selected` gets the stable ordered list of IDs (`glaze`, `flatness`, `mark`, `rim`); assign an iterable to restore a saved state.
- `complete` is true only when all four checks are selected.
- User changes emit the bubbling/composed `cd-inspection` event with `{selected, complete, changed, description}`. Programmatic changes are silent.
- Native checkboxes can be toggled with Space or with their 44 px labels. The count is announced politely. With reduced motion, the same art states appear without transitions.
- This is a manual checklist, not a defect detector. A checked state records the reviewer's decision.

The art is component-local vector drawing in `scene.js`: film-like walnut shadows and grain, hand-drawn glaze/crackle, contrasting slip, separate articulated brass tools, and a seal derived from the selected state. No network assets.
