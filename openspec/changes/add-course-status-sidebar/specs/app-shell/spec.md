# Spec Delta

## ADDED Requirements

### Requirement: Authenticated header presents global course status controls

Every authenticated route header SHALL include right-aligned course status controls after the primary header actions. The controls SHALL remain visible on narrow viewports, SHALL NOT increase the header height, and SHALL NOT alter route content layout.

#### Scenario: Open any authenticated route

- **WHEN** an authenticated user opens `/home`, `/shop`, or another authenticated route
- **THEN** the course status controls appear on the right side of the app header

#### Scenario: Narrow viewport

- **WHEN** the viewport is narrow
- **THEN** the course status controls remain visible in compact form

#### Scenario: Header layout

- **WHEN** the status controls are visible
- **THEN** the header remains 48px tall and route content keeps its existing width

#### Scenario: Status container width

- **WHEN** the status controls are displayed
- **THEN** their container is 16rem wide to match the sidebar and the controls remain right-aligned
