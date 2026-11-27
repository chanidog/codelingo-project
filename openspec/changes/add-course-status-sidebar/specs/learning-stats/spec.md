# Spec Delta

## Purpose

Defines the account-wide streak, points, and health presentation, including default values, accessible communication, and placeholder actions.

## ADDED Requirements

### Requirement: Learning stats are global and read-only in v1

The system SHALL present one account-wide stats set with streak `0`, points `0`, health `5`, and maximum health `5`. Version 1 SHALL NOT persist or mutate these values.

#### Scenario: Initial presentation

- **WHEN** an authenticated user opens a page that displays learning stats
- **THEN** the system shows streak `0`, points `0`, and health `5`

#### Scenario: Switch courses

- **WHEN** the user switches the active course
- **THEN** the learning stats remain unchanged because they are account-wide

#### Scenario: Reload

- **WHEN** the user reloads the application
- **THEN** the same hardcoded defaults are shown

#### Scenario: No active course

- **WHEN** an authenticated user has no active course
- **THEN** streak, points, and health remain visible alongside the course-selection control

### Requirement: Each stat has an independent placeholder action

Streak, points, and health SHALL each render as a separate focusable ghost button. Activating a stat button SHALL NOT navigate, change state, or open another view in v1.

#### Scenario: Keyboard focus

- **WHEN** a keyboard user tabs through the status controls
- **THEN** streak, points, and health each receive focus in order

#### Scenario: Activate a stat

- **WHEN** the user activates the streak, points, or health button
- **THEN** the current view and stats remain unchanged

### Requirement: Stat values are communicated accessibly

Each stat SHALL show a distinct fire, premium-gem, or heart icon beside its visible value. The system SHALL provide an accessible name that includes the stat name and value; health SHALL include the maximum only in its accessible name.

#### Scenario: Screen reader labels

- **WHEN** a screen reader focuses the stat buttons
- **THEN** it announces “Streak: 0 days”, “Points: 0”, and “Health: 5 out of 5”

#### Scenario: Visible health value

- **WHEN** the health stat is displayed
- **THEN** the visible value is `5` without a visible `/5` suffix

#### Scenario: Stat foreground colors

- **WHEN** the stats are displayed
- **THEN** streak uses the active palette's yellow foreground, points uses sky, and health uses maroon

### Requirement: Stats use recognizable non-color-only presentation

The system SHALL keep the numeric values visible and SHALL use distinct icon shapes so streak, points, and health are not communicated by color alone.

#### Scenario: Monochrome display

- **WHEN** the status icons are displayed without their colors
- **THEN** users can still distinguish streak, points, and health by icon shape and accessible label
