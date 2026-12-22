# Design

## Context
Airavat exposes Handbook365 and TypeScript types. Apiclient ships ESM, CJS and declarations. SharePoint loads the web part via its manifest.

## Goals / Non-Goals
Reduce unused source and dependencies across all three packages. Exclude public API removals, feature retirement, framework updates and generated file edits.

## Decisions
Trace imports from package entry points, scripts, manifests and build configuration. Cross-check unused-symbol reports against dynamic loading, side effects, styles, localization, peer dependencies and type exports. Record evidence per removal and retain uncertain candidates. Compare public declarations and package contents before and after each batch.

## Risks / Trade-offs
Static scans miss external consumers. Preserve exported symbols even if no workspace import exists. Revert any batch that breaks a consumer or changes configured navigation.
