# Contributing to Celadon Detent UI

Start with a specific situation a person will be in. “The wheel snaps to the wrong stop when my pointer crosses the lower left” is useful; “make the animation better” does not say what should change. New interactions need an accessible route and should work without sound, artwork, an account, or a network after the files are loaded.

## Local setup

Use Node.js 22 or newer. Run `npm ci`, `npm test`, and `npm run check`. Open `npm start` in another terminal and visit the address it prints. Most fixes should touch the relevant component or its pure model helper. Inspect both package exports and bundled assets if moving a module. No npm publishing credentials are necessary to contribute.

## Working with motion

Watch the motion study and read [Art and motion](docs/ART_AND_MOTION.md). Keep the object’s movement and response ahead of decorative feedback. Test keyboard, pointer, touch, reduced motion, optional sound, and cancellation. For example, if a new release animation finishes before the user changes their mind, that shouldn’t commit a canceled drag. Do not animate an unrelated panel or remove an accessible input to make the demo look cleaner.

## Review checklist

- Write a one-sentence problem and record what mode and viewport expose it.
- Keep one meaningful file per commit when feasible; do not make empty commits.
- Add or adjust a regression test and run the local verification commands.
- Include a real before/after recording for a motion change, if possible, and link a short written description.
- Update documentation when changing an event, accepted range, or supported integration. Add no placeholder documents.
- Keep authored and referenced material distinct. Do not copy reference video frames, fonts, recordings, proprietary assets, or logos without rights and appropriate attribution.
- Never put a registry credential, private dashboard, or person’s information into an issue, screenshot, or pull request.

## Review and release

Open a focused pull request for outside contributions. A checked box should refer to evidence in the PR description, not a claim that a workflow probably ran. Use [Testing](docs/TESTING.md) for verification and [Release procedure](docs/RELEASING.md) for deployment. Report security issues through the private path in [SECURITY.md](SECURITY.md), not a public issue.
