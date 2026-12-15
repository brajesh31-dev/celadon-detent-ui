# Privacy and limitations

No accounts, telemetry, advertising, geolocation, cookies, or browser storage are required by these components. The gallery does not send selected values, lap records or dates to an API. Values, countdown targets and laps stay in memory and ordinarily disappear when the page is closed or refreshed. External links, such as the source and issue tracker, are explicit destinations.

The dial requests its own image plates from the same host. The optional video and captions are loaded from that same origin; the media element uses `preload="none"`. The browser or hosting service may log ordinary requests under its own policies. An application embedding the library controls its own data handling; the library does not claim to protect values from scripts that share the page.

## Reliability limits

Do not use the library for urgent reminders, medical or safety-critical alarms, attendance or payroll, or anything that needs guaranteed background execution. A frozen tab cannot update until it resumes. A changed system clock can affect wall-clock timers. Monotonic stopwatch intervals and local dates are different constructs; compare like with like.

Quiet hours calculates elapsed clock minutes for an abstract time-of-day window. It does not manage operating-system notifications and does not apply daylight-saving transitions to that abstract range. Deadline instead takes a local browser date and time. If the chosen local time is ambiguous, the host should ask the user for an explicit time zone and offset instead.
