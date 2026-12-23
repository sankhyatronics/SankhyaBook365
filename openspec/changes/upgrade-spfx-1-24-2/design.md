# Design

## Context
The three pnpm packages share React 18.3.1. Handbook365WebPart uses ReactDom.render and unmountComponentAtNode. The root build runs update-version.

## Goals / Non-Goals
Produce a repeatable 1.24.2 package while retaining existing instances. Exclude feature changes and unrelated dependency updates.

## Decisions
Use the [Microsoft release notes](https://learn.microsoft.com/sharepoint/dev/spfx/release-1.24.2) and a matching scaffold to compare Node, React types, TypeScript, Heft and rig settings. Pin coordinated SPFx packages in pnpm-workspace.yaml. Independently versioned tools follow their own compatibility ranges. Keep the existing render lifecycle unless compatibility requires a change.

Build apiclient, airavat and sankhyabook in dependency order with package scripts to avoid incidental version edits. Preserve manifest and solution IDs. Use the normal release version increment for staging.

## Risks / Trade-offs
A missing working lockfile obscures dependency drift. Compare with the committed baseline in isolation and reconcile local edits before regeneration. If staging fails, withhold release and revert the upgrade as a unit.
