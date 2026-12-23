# Tasks

## 1. Establish reachability

- [x] 1.1 Capture baseline build results, public declarations, packaged files and dependency lists for apiclient, airavat and sankhyabook.
- [x] 1.2 List candidate files, symbols and dependencies with unused-symbol diagnostics and reference searches. Trace manifest, dynamic, script, style, locale, type and peer usage before classifying each candidate.

## 2. Clean and verify

- [x] 2.1 Remove proven unused internal code in small package-specific batches. Record retained ambiguous candidates and reasons.
- [x] 2.2 Remove confirmed unused direct dependencies and orphaned catalog entries. Review lockfile changes and verify a clean frozen install.
- [x] 2.3 Build all three packages, run available tests and compare declarations, ESM and CJS imports, production bundles and manifests against the baseline.
- [ ] 2.4 Smoke-test page loading, localized navigation, site selection and property editing in a test instance. Restore any removal that caused a regression.

## Verification

The unused-symbol check identified an unused profile response in copyPage. Both mocked copy paths failed on the extra GET before removal and passed afterward. The tree check covered null, zero, missing and valid parents plus sorted children. The old second orphan branch could never run after a successful map membership check.

No source or build configuration imports the three removed direct SPFx dependencies. SPFx still resolves component-base and lodash-subset transitively. The other twelve removed catalog entries had no workspace consumer. Retained Storybook authentication and stories, localized resources, the manifest entry point, public exports and build tooling.

A fresh offline frozen install passed. All three builds passed. The 82-file inventory and declaration hashes matched the upgrade baseline. API ESM and CommonJS imports, UI ESM import, production package IDs and solution version passed. Heft found zero Jest suites. No live SharePoint site was configured.
