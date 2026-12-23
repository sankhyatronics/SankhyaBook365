# Tasks

## 1. Align dependencies

- [x] 1.1 Record baseline solution and manifest IDs, saved properties and lockfile status. Compare Node, pnpm, TypeScript, React and Heft requirements with the 1.24.2 scaffold.
- [x] 1.2 Update the catalog and any local SPFx pins, rig and lint configuration. Check React DOM mounting and disposal compatibility.
- [x] 1.3 Reconcile the missing lockfile with repository history, regenerate in isolation and review the dependency diff for unrelated upgrades.

## 2. Verify delivery

- [x] 2.1 Run pnpm install --frozen-lockfile from a clean checkout and confirm direct SPFx versions and React peer resolution.
- [x] 2.2 Build apiclient, airavat and sankhyabook in order. Record Heft test results, inspect the production .sppkg IDs and verify the lockfile remains unchanged.
- [ ] 2.3 In an authorized test site, upgrade an existing instance and check saved sites, pagination, links, both menus and repeated edit and reload cycles. Record any unverified checks.

## Verification

Node 26.15.1 and pnpm 11.6.0 installed the frozen lockfile. The three production builds passed with React 18.3.1 and all twelve direct Microsoft packages at 1.24.2. Heft found zero Jest suites. The packaged XML retains solution e41b62b0-2127-4dd0-8144-aa0731566d70 and component e62bd41f-ed37-4450-b0c1-7443b256e4c2 at solution version 1.0.8.0. The build left the lockfile unchanged.

PnP controls resolve their own React 17 types. Workspace packages use React 18 types. The webpack toolchain resolves schema-utils 4.7.0. A fresh strict frozen install and pnpm peers check passed. No tenant was configured for the live upgrade test.
