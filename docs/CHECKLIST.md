# Repository completion checklist

Source categories come from the portfolio repository checklist. This is a per-project checklist, not a promise that every possible file is useful here.

| Area | Included | Additional evidence before marking complete |
|---|---|---|
| README, imagery and orientation | README, gallery, standalone scene demos, links, API and architecture diagrams | Open the hosted UI and verify its exact revision |
| Community | Author, maintainers, contribution guide, code of conduct, support, issue forms, PR template and code owners | Confirm issue and PR queues on GitHub |
| Licensing and provenance | MIT for original content, artwork derivation guide | Verify release archive includes License and original artwork |
| Libraries and distribution | Umbrella ES modules, declarations, component subpaths, package lock and GitHub-only publish target | Offline artifact install and exact registry version |
| Automation | CI, Pages, CodeQL, secret and malware scans, release and Dependabot | Verify completed runs on main and native alert panels |
| Quality | Domain tests, gallery contract, browser desktop and 390 px, keyboard/touch/motion | Retest live after Pages deploy; confirm no failed assets |
| Operations | Local CLI, deployment and release procedures, distribution limits, privacy and security reporting | One default branch; no pending issues or pull requests |

Not applicable: backend API schema, cloud database, migrations, credentials for visitors, Docker, medical claims, telemetry, service status/on-call rotations, or a generated historical notice. The package and gallery have no third-party runtime modules. Build-tool dependencies belong in the manifest, lockfile and audit, not a copied license appendix for code we do not redistribute.
