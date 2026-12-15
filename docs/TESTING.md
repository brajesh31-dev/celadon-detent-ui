# Testing and verification

Run `npm ci`, `npm test`, and `npm run check` from the root. The logic tests exercise input boundaries and duration helpers. The contract check counts registered controls in the gallery, measures the artwork payload and inspects the dry-packed install manifest. A passing archive inspection is not evidence that the hosted registry serves it.

## Browser evidence

Use both a desktop viewport and a narrow phone viewport. Confirm zero console errors and loaded image plates. Use a native keyboard input to select 35 minutes and press Use interval. The countdown should be 35:00 and should not already be running. Repeat using a wheel drag. Check lost capture restores the prior setting, and test the keyboard path with reduced motion and from a direct gallery visit.

Exercise independent scenarios: pause a countdown without losing remaining time; create a nonzero stopwatch lap; clear the rail; select overnight quiet hours; show a negative budget as over allocation; reject a deadline in the past; skip to a second chain stage; start and stop cadence. Browser tests should check accessible state instead of relying on text colors or animation durations.

## Evidence levels

- **Local**: exact tree passes tests and pack checks, including an offline install when testing the package artifact.
- **Hosted**: relevant Actions and security checks pass on the same commit; Pages returns the intended build and all component assets.
- **Released**: the tag references the verified commit, assets match checksums, and documented publication channels resolve the version.
- **Unverified**: inaccessible or outstanding checks should be left open, not treated as a pass.

Screenshots are design evidence only. Runtime behavior must be exercised separately. Report regressions using the appropriate issue template, and do not include secrets in CI logs or screenshots.
