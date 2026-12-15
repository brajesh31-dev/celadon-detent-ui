# Install and run

## Repository and browser gallery

Clone the public repository, run `npm ci`, then `npm start`. Open the printed local URL. The gallery reaches each scene via its component’s own module and artwork; it does not need a registry credential, database, build server, fonts service, or analytics account.

For a direct embed, copy the specific `components/<name>/` folder and `components/shared/` to the corresponding directories on a static host. Keep relative paths so local image plates load:

```html
<script type="module" src="./components/clay-press/index.js"></script>
<cd-clay-press value="25"></cd-clay-press>
```

Standalone demos replicate actual component behavior. The self-contained Last Firing demo works as a local HTML file; other demos require HTTP module loading. The gallery and published module are separately verified.

## GitHub Packages

After a version is available, configure the package scope:

```ini
@brajesh31-dev:registry=https://npm.pkg.github.com
```

Set up GitHub Packages access on your device; never commit a token. Then install `@brajesh31-dev/celadon-detent-ui`. Import the root or one of its ten subpaths. npm, pnpm and Yarn are client alternatives, not separate publish destinations. Public npm.js hosting is a separate owner action and is not claimed here.

With web bundlers, ensure that component-local art reachable through relative module URLs is copied. If browser modules are used directly, the packaged source structure is already suitable. A static 404 on an art file is usually an asset-copy or base-path error, not an argument the component needs.
