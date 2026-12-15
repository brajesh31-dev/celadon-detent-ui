# Component API

Each subpath is relative to `@brajesh31-dev/celadon-detent-ui`. Import the umbrella root to register every tag. These are browser modules: defer imports until client-side execution when server rendering.

| Tag | Subpath | State or command | User event |
|---|---|---|---|
| `cd-countdown` | `countdown` | `setMinutes(number)` prepares a duration | `celadon-complete` with `{seconds}` after release |
| `cd-interval-dial` | `interval-dial` | `value`, `setValue(number)`, `seat()` | `celadon-detent` and `celadon-interval` with `{minutes}` |
| `cd-glaze-valve` | `glaze-valve` | boolean `open` | `celadon-glaze-valve` with `{open,fill}` |
| `cd-glaze-samples` | `glaze-samples` | `value`, one of four finishes | `celadon-glaze-sample` with `{value,sample}` |
| `cd-drying-rack` | `drying-rack` | normalized `window` hours | `celadon-drying-rack` with `{start,end,endpoint}` |
| `cd-tile-stack` | `tile-stack` | bounded numeric `count` | `celadon-tile-stack` with `{count,delta}` |
| `cd-inspection-bench` | `inspection-bench` | `selected`, `complete` | `cd-inspection` with `{selected,complete,changed,description}` |
| `cd-clay-press` | `clay-press` | set `value` from 0–100 | `cd-press` with `{value,complete}` |
| `cd-firing-queue` | `firing-queue` | `order`, `setOrder(ids)`, `moveTo(id,index)` | `celadon-queue-change` with `{order}` |
| `cd-batch-ledger` | `batch-ledger` | ISO date `value`; `setDate(date, options)` | `celadon-batch-date` with `{date}` |

The custom events bubble and cross the shadow boundary. User-driven events and programmatic setters differ; see each folder’s README for whether a setter emits. For example, assigning a Clay Press percentage changes the scene without echoing a user event. The date picker represents a civil date and does not translate it through a time zone.

```js
const press = document.querySelector('cd-clay-press');
press.value = 64;
const batch = document.querySelector('cd-batch-ledger');
batch.addEventListener('celadon-batch-date', ({ detail }) => {
  document.querySelector('#recorded-date').textContent = detail.date;
});
```
