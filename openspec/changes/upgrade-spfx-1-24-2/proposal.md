# Proposal

## Why
The catalog pins SPFx 1.22.2. Moving to 1.24.2 brings the React 18 dependency fixes to this pnpm workspace.

## What Changes
- Align SPFx runtime, build rig, plugins and lint packages with 1.24.2.
- Verify a reproducible installation and an in-place SharePoint upgrade.

## Capabilities

### New Capabilities
- `spfx-packaging` covers the toolchain and upgrade-compatible solution package.

### Modified Capabilities

## Impact
The workspace catalog, lockfile and web part build may change. Existing pages must retain their configuration.
