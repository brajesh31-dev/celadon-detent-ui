# Install Celadon Detent UI

## Direct browser use

Copy the `components/` folder and `assets/dial-*.webp`, preserving their structure. To run the full gallery, also include `index.html`, `gallery.js`, `gallery.css`, `index.js`, the preview clip and captions. Serve the files over HTTP. Direct module imports are suitable for static hosting without any bundler.

```html
<script type="module" src="./components/quiet-hours.js"></script>
<cd-quiet-hours></cd-quiet-hours>
```

## GitHub Packages

After a release is verified at the registry, save a project-level scope mapping in `.npmrc`:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Set up access to GitHub Packages using GitHub’s documented authentication guidance. Do not commit credentials. Then install:

```sh
npm install @brajesh31-dev/celadon-detent-ui
```

npm, pnpm and Yarn are clients for a registry; using them does not create another release. This project does not claim a public npmjs.com version. For static integrations where registry authentication is undesirable, use an official GitHub Release archive when available.

## Verify an installation

Open a real page, import the component, and check that `customElements.get('cd-interval-dial')` resolves. The dial images should respond from paths relative to the module, not from the website root. With asset-aware bundlers, keep the companion files available; if your bundler cannot discover dynamically selected `new URL` paths, copy the WebP files to the corresponding relative directory or use the standalone browser archive.

Common failures: open the app over HTTP rather than `file://`; confirm the exact package scope and version; verify that the server sends JS as a JavaScript MIME type; do not execute the browser module during server rendering.
