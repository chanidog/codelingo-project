# Spec Delta

## ADDED Requirements

### Requirement: Course home reserves a desktop status sidebar

At `lg` and above, the course home SHALL use a wider shell while preserving the lesson column at `max-w-xl`. A `w-48` status sidebar SHALL sit to the right and remain sticky at `top-24`. Below `lg`, the sidebar SHALL be hidden.

#### Scenario: Desktop layout

- **WHEN** an authenticated user opens the course home at `lg` or above
- **THEN** the lesson path remains `max-w-xl` and the status sidebar appears to its right

#### Scenario: Narrow layout

- **WHEN** the viewport is below `lg`
- **THEN** the status sidebar is not rendered and the lesson path uses the available width

#### Scenario: Scroll the course home

- **WHEN** the user scrolls a long course home
- **THEN** the status sidebar remains sticky while the lesson path scrolls

### Requirement: Status sidebar presents course identity and global stats

After the active course loads, the system SHALL render a `Course status` landmark with no visible heading. Its controls SHALL be ordered top-to-bottom as course logo, streak, points, and health.

#### Scenario: Course is loading

- **WHEN** the active course is still loading
- **THEN** the status sidebar is absent

#### Scenario: Course is ready

- **WHEN** the active course finishes loading
- **THEN** the sidebar shows the course logo followed by streak, points, and health

### Requirement: Course logo control opens course information

The sidebar’s course-logo control SHALL be a full-width ghost button containing only the 32px active-course logo. It SHALL link to `/home/course-info` and expose the accessible name “Course information”.

#### Scenario: Activate the course logo

- **WHEN** the user activates the course-logo button
- **THEN** the course information page opens

### Requirement: Status sidebar follows the sidebar theme

The status sidebar SHALL use the sidebar surface, foreground, border, accent, and accent-foreground tokens. Its controls SHALL use the ghost-button treatment with sidebar-colored hover states.

#### Scenario: Theme changes

- **WHEN** the user switches between light and dark themes
- **THEN** the status sidebar colors follow the active sidebar token values
