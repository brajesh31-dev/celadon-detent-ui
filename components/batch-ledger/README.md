# Batch Ledger

A ceramic date picker that places the selected civil date into a maker’s plaque. Choose a date to mark it, or press **Press seal** to see the stamp strike again. The metal die contacts the plaque before the inlay appears; a short dust trace comes off the die. Repeated changes cancel stale strikes so the latest date wins.

```html
<script type="module" src="./index.js"></script>
<form>
  <cd-batch-ledger name="kilnBatch" min="2026-01-01" max="2027-12-31" required></cd-batch-ledger>
</form>
```

- **API:** `value` is an ISO civil date `YYYY-MM-DD`, or `''`. `setDate(date, {animate, notify})` returns whether the value changed; an invalid date or out-of-bounds value is rejected. `celadon-batch-date` bubbles and is composed with `detail.date` when a user changes the date. An empty date clears the mark.
- **Forms:** `name`, `value`, `min`, `max` and `required` integrate with native forms. Reset restores the `value` attribute. No timezone transform or external storage.
- **Input and motion:** Native date input supports the browser’s picker and keyboard operation. The stamp runs after a valid edit and can be replayed with a native button. Reduced-motion users see the same state immediately. The status is live; artwork is decorative.
- **Art:** Original glazed terracotta, wood-backed plaque, slip florals, brass die and turned wooden handle. Local WebP images plus a text impression; they do not load external resources.

[Standalone demo](demo.html). To reproduce the art from this folder, run `mkdir -p /tmp/ledger-art; blender -b -t 2 -P art/render.py -- /tmp/ledger-art ledger`, then encode the two PNGs as WebP under `assets/`.
