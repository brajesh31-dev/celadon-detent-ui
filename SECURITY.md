# Security

Use GitHub’s private vulnerability reporting for this repository if enabled. If it is not available, first ask for a private contact route through the maintainer without disclosing exploit details, credentials, personal information or affected accounts publicly. Include the tested commit or package version, browser, affected component and observable impact. Share only the smallest safe example needed to explain the failure.

The gallery is static and depends on no runtime services. This does not make it immune to security issues. Pay particular attention to unsafe DOM insertion, source distribution, asset origins and workflow permissions. The components render entered values as text or validated numbers; do not replace those paths with untrusted HTML. Keep registry tokens out of the repo, use the GitHub-provided job token only in the publish job, and verify minimum workflow permissions by job.

Investigate reports before making public claims. Do not mark a finding fixed until the fix and the affected distribution are verified. Do not interpret clean dependency scans as evidence that secrets, source code, or release assets have also been scanned.
