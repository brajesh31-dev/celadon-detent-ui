# Release procedure

Before claiming completion, review issues and pull requests, dependency review, Actions, code scanning and secret/malware scanning. Record the status on the exact commit you intend to tag. If a check has not run or you cannot access the native results, record it as outstanding. Do not clear issues by closing legitimate unresolved reports or remove a branch containing unique work.

1. Confirm the package version, changelog and clean default branch.
2. Run local tests, browser smoke checks and offline package verification. Check the curated static gallery includes the scene images and standalone demos.
3. Confirm Pages is enabled with the intended GitHub Actions source and verify assets on the live URL. See [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
4. Verify all required hosted gates on the exact candidate. Check there are no open issues or PRs relevant to release and no unreviewed security alerts.
5. Create a new immutable GitHub Release tag. Build a browser ZIP, an umbrella archive and artifact checksums. Unpack into a fresh directory and verify the install and a browser route before uploading.
6. Publish the umbrella package to GitHub Packages and verify registry install or exact package metadata. Leave component subpaths in the umbrella. Public npm is the owner’s separate step.
7. Check release links, archived checksums, the hosted gallery, and the tagged package before reporting release complete.

For a problem after release, keep the original artifact and tag intact. Document impact and release a corrected version after retesting. If the gallery itself needs immediate rollback, deploy a known good earlier commit and verify the live revision.
