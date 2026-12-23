# Proposal

## Why
The web part consumes two local libraries. Unused modules and dependencies can survive in distribution files even when no page uses them.

## What Changes
- Remove verified unreachable source and unused direct dependencies across the three packages.
- Check the published files and dependency manifests while protecting supported exports and dynamically loaded resources.

## Capabilities

### New Capabilities
- `production-dependencies` defines which dependencies and modules the workspace distributes.

### Modified Capabilities

## Impact
Changes may affect package manifests, source, lockfile and generated distributions. Public APIs, UI behavior and framework versions remain stable.
