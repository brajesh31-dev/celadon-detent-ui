# Component API

Import the umbrella `@brajesh31-dev/celadon-detent-ui` to register all ten elements. For a narrower bundle, append the component id, for example `@brajesh31-dev/celadon-detent-ui/quiet-hours`. These modules register browser elements on import. In a server-rendered application, import only on the client.

| Element | Subpath | Settings | Events and methods |
|---|---|---|---|
| `cd-interval-dial` | `interval-dial` | `value="10"` at connection; optional `sound` | `setValue(number)`, `seat()`, `celadon-detent` and `celadon-interval`: `{ minutes }` |
| `cd-countdown` | `countdown` | 1–120 minutes in UI | `setMinutes(number)`; `celadon-complete` when reached |
| `cd-focus-cycle` | `focus-cycle` | Focus 1–90 min, rest 1–60 min | `celadon-phase`: `{ phase: "focus" \| "rest" }` |
| `cd-stopwatch` | `stopwatch` | Start, pause, resume and reset | `elapsed()` in ms; `celadon-lap`: `{ milliseconds }`; `celadon-laps-cleared` |
| `cd-lap-rail` | `lap-rail` | Up to 99 nondecreasing elapsed totals | `lap(milliseconds)`, `clear()` |
| `cd-quiet-hours` | `quiet-hours` | Start/end clock inputs; equal times invalid | `celadon-quiet-hours`: `{ start, end, duration, overnight }` |
| `cd-time-budget` | `time-budget` | Available and allocated minutes, at most 30 allocations | `celadon-budget`: `{ total, left, items }` |
| `cd-deadline` | `deadline` | Future `datetime-local` | `celadon-deadline` when reached |
| `cd-interval-chain` | `interval-chain` | Up to 20 stages, 1–120 whole minutes each | `celadon-chain-complete` on conclusion |
| `cd-checkpoint` | `checkpoint` | Check-in every 1–60 minutes | `celadon-checkpoint`: `{ index }` |

Events bubble and cross the element’s shadow boundary. They contain numbers and string values, not DOM references, and consumers should still check expected fields when an arbitrary page script can dispatch events. Countdown, deadline, and chain emit completion once per run. A checkpoint delayed by browser suspension reports the latest reached checkpoint rather than trying to spam every missed one.

## Use a quiet window as application state

```js
document.querySelector('cd-quiet-hours')
  .addEventListener('celadon-quiet-hours', ({detail}) => {
    document.querySelector('#summary').textContent =
      detail.start + ' to ' + detail.end + (detail.overnight ? ' next day' : '');
  });
```

The element describes a time range; it does not suppress notifications on its own. The duration is time-of-day arithmetic and does not account for calendar date or daylight-saving changes. Use an explicit timestamp for deadline scheduling.

## Display lap records

```js
const stopwatch = document.querySelector('cd-stopwatch');
const rail = document.querySelector('cd-lap-rail');
stopwatch.addEventListener('celadon-lap', ({detail}) => {
  rail.lap(detail.milliseconds);
});
stopwatch.addEventListener('celadon-laps-cleared', () => rail.clear());
```

Use elapsed totals since stopwatch start, not split durations. The rail derives splits against the prior total. The display has whole-second precision; the event preserves milliseconds. Browser validity, UI limits, and data lifetime are documented in [Architecture](ARCHITECTURE.md).
