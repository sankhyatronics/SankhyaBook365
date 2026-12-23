# production-dependencies Specification

## Purpose
Keep distributed workspace packages free of confirmed unused dependencies while preserving consumer compatibility.

## Requirements

### Requirement: Production package contents
Each package SHALL exclude confirmed unreachable internal modules and unused direct runtime dependencies from its distribution.

#### Scenario: Unused internal module
- **WHEN** a module has no supported entry point, runtime reference, registration, side effect or public export
- **THEN** the production distribution contains no executable copy of that module

#### Scenario: Obsolete dependency
- **WHEN** a dependency has no remaining runtime, peer, tooling or type contract in a package
- **THEN** that package no longer declares it directly

### Requirement: Consumer compatibility
The cleaned packages SHALL retain supported exports and SharePoint resource loading.

#### Scenario: Existing consumer
- **WHEN** a consumer imports Handbook365, createApiInstance and their existing public types from the respective packages
- **THEN** the imports resolve and type checking succeeds without consumer edits

#### Scenario: Configured SharePoint instance
- **WHEN** an existing page loads the cleaned web part
- **THEN** localized labels, configured navigation and site content load as before
