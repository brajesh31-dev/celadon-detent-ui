# Accessibility and input behavior

The gallery contains native buttons, a native range input, similarly labeled time fields, an optional video, and no autoplay. The primary visual dial is supplementary to its native input; it is hidden from assistive technology so users hear one control, not two competing widgets. The native range exposes minutes through `aria-valuetext` and remains available even if art fails.

## Input and announcements

| Interaction | Pointer or touch | Keyboard and assistive technology |
|---|---|---|
| Dial selection | Capture the rim, turn, release; cancellation restores the initial value | Tab to the duration range and use arrow keys. Home and End select the ends of the range |
| Apply duration | Activate Use interval | Press Space or Enter on Use interval. Countdown is prepared but not started |
| Countdown | Start, pause, reset | Same native button sequence; completion is announced once |
| Quiet window | Use time inputs and Apply window | Time inputs expose native field semantics; invalid ranges are announced |
| Preview video | Play optionally | Tab to the video controls; use the English captions or the visible sound cue text |

Readouts that update every fraction of a second are deliberately not live regions. Validation, applied settings, completed timers and checkpoint transitions can be announced politely. No color alone carries a selection or completion state. The optional sound starts off and the gallery does not demand audio permission on load.

## Checks before shipping

1. At 390 CSS pixels, verify each control is fully reachable and no horizontal page scroll is introduced.
2. Hide images or block their requests; use the range and apply a duration successfully.
3. Enable reduced motion at the OS or browser level: the dial still reaches the same selected state, without the animated lock pulse.
4. Use Tab, Shift+Tab, standard native slider keys and the skip link. The browser’s focus indicator must remain visible.
5. Use a screen reader for live announcements, component labels, link purpose and the video’s text alternative. Automated tests do not replace this product check.

This is an implementation and verification guide, not a blanket conformance claim. Report the browser and assistive technology combination as well as the actual and expected behavior.
