# Test the scenes and the artifact

```sh
npm ci
npm test
npm run check
npx playwright install chromium
npm run test:browser
```

The unit suite covers each named module or model. The repository contract reads the actual catalog, counts the matching tags, checks every component has its own docs/demo/test and independent export, and inspects the packed artifact for runtime assets and local module dependencies. Production art has a per-scene and aggregate budget.

Browser verification runs the desktop and narrow gallery, checks that the off-screen date panel has not already loaded, fires the kiln from its visual latch using the keyboard, chooses a duration through the wheel and checks it reaches the kiln without starting it. It opens all ten standalone routes and detects uncaught errors and local failed requests. Each component folder describes additional checks: dragging or moving the queue by keyboard, exercising bounds, reversal, tap alternatives and reduced motion.

## Evidence to keep

- A verified local test is not a hosted workflow result.
- Capture start, response and payoff for presentational inspection.
- Reproduce package installation in a fresh, offline directory before using a registry.
- Compare deployed revision and selected asset bytes to the tested commit.
- Record native Dependabot, secret and CodeQL alert counts separately from npm audit and ClamAV.
