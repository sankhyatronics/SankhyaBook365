# spfx-packaging Specification

## Purpose
Ensure that SankhyaBook365 builds reproducibly and upgrades existing SharePoint installations.

## Requirements

### Requirement: Reproducible SPFx package
The workspace SHALL build the production SharePoint solution using SPFx 1.24.2 with a frozen pnpm lockfile.

#### Scenario: Clean build
- **WHEN** a supported Node environment installs the locked workspace and builds the packages in dependency order
- **THEN** the direct SPFx runtime and matching build rig resolve to 1.24.2 and Heft produces a production .sppkg without changing the lockfile

### Requirement: In-place upgrade
The package SHALL preserve the solution and web part identities and existing property values.

#### Scenario: Existing page after upgrade
- **WHEN** a site upgrades from the previous release and reopens a configured page
- **THEN** the existing web part renders without reinsertion and retains selected sites, page size, menu preferences and link target
