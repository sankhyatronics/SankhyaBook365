# Handbook settings Specification

## Purpose
Describe how the SharePoint web part configures the Handbook365 component.

## Requirements

### Requirement: Default display settings
The web part SHALL supply defaults when display properties are absent.

#### Scenario: First render without saved settings
- **WHEN** a page loads a web part without configured display properties
- **THEN** it passes a left menu size of 250, a page size of 20, a same-window link target and an enabled top menu

### Requirement: Saved display settings
The web part SHALL pass the configured sites and display choices to the handbook.

#### Scenario: Customized web part
- **WHEN** a saved instance has selected sites, a page size of 10 and the top menu explicitly disabled
- **THEN** the handbook receives those sites, a page size of 10 and the disabled top menu setting
