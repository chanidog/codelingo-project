# course-home Specification

## Purpose

Defines the local-first course catalog, selection, overview, Markdown content, and sequential lesson progression that authenticated users rely on in the Learn area.

## Requirements

### Requirement: Course catalog exposes selectable courses

The system SHALL list official courses and SHALL allow an authenticated user to select one. Selection SHALL expose pending, active, error, and empty states without blocking the rest of the catalog.

#### Scenario: Select an official course

- **WHEN** an authenticated user selects an official course
- **THEN** the course becomes active and the user is taken to the course overview

#### Scenario: Selection fails

- **WHEN** the selected course cannot be fetched or validated
- **THEN** the catalog shows an error and the previous active course remains unchanged

#### Scenario: No community courses exist

- **WHEN** the community course list is empty
- **THEN** the catalog shows an empty state explaining that community courses will appear there

### Requirement: Selected course persists across reloads

The system SHALL persist the selected course and its active identifier in browser storage. A reload SHALL restore the same course without requiring reselection.

#### Scenario: Reload with an active course

- **WHEN** a user reloads the application with a selected course
- **THEN** the course overview reads the persisted course

#### Scenario: Stored course is unavailable

- **WHEN** the active identifier references no readable course
- **THEN** the system clears the stale identifier and returns the user to course selection

### Requirement: Invalid course content is rejected

The system SHALL validate catalog metadata, course manifests, identifiers, counts, and referenced assets. Production builds SHALL fail when official course content is invalid.

#### Scenario: Duplicate lesson identifier

- **WHEN** two units contain a lesson with the same identifier
- **THEN** validation rejects the course manifest

#### Scenario: Missing Markdown asset

- **WHEN** a manifest references a missing course information or unit notes file
- **THEN** catalog validation fails with the missing asset path

#### Scenario: Invalid quiz shape

- **WHEN** a lesson does not contain exactly three quizzes with five uniquely identified questions each
- **THEN** validation rejects the course manifest

### Requirement: Course overview presents units and lessons in order

The system SHALL render units in manifest order and lessons in unit order. Each unit SHALL show its number, title, notes action, and staggered lesson path.

#### Scenario: Open the course overview

- **WHEN** an authenticated user opens an active course
- **THEN** every unit appears in order with its lessons arranged along the staggered path

#### Scenario: Open unit notes

- **WHEN** the user activates a unit notes action
- **THEN** the notes page for that unit opens

### Requirement: Course and unit Markdown pages render stored content

The system SHALL render course information and unit notes from the Markdown paths stored in the active course. Pages SHALL expose loading, error, and missing-content states.

#### Scenario: Course information is available

- **WHEN** the active course defines a course information path
- **THEN** the course information page renders that Markdown content

#### Scenario: Unit notes are unavailable

- **WHEN** a unit has no notes path
- **THEN** the notes page explains that notes will appear there

### Requirement: Lesson progression follows completion order

The system SHALL mark lessons with progress as completed, unlock the first lesson without progress in course order, and lock every later lesson without progress.

#### Scenario: No lesson progress exists

- **WHEN** no lessons are completed
- **THEN** only the first lesson is unlocked and all later lessons are locked

#### Scenario: Earlier lessons are completed

- **WHEN** a prefix of lessons is completed
- **THEN** completed lessons show completion and the next lesson is unlocked

#### Scenario: Completion has a gap

- **WHEN** a later lesson is completed while an earlier lesson is not
- **THEN** the later lesson still shows completion and the first incomplete lesson is unlocked

### Requirement: Lesson popovers expose quiz context and lock state

The system SHALL allow only one lesson popover at a time. Unlocked lessons SHALL show the first quiz position and total quiz count. Locked lessons SHALL explain that the current lesson must be finished first. The quiz action SHALL remain a placeholder until quiz routes exist.

#### Scenario: Open an unlocked lesson

- **WHEN** the user opens the unlocked lesson popover
- **THEN** it shows the lesson number, title, first quiz position, total quiz count, and Start quiz action

#### Scenario: Open a locked lesson

- **WHEN** the user opens a locked lesson popover
- **THEN** it shows the lesson number, title, unlock explanation, and locked Start quiz action

#### Scenario: Open another lesson

- **WHEN** a lesson popover is open and the user opens another lesson
- **THEN** the first popover closes and only the second remains open

### Requirement: Active lesson communicates course progress

The unlocked lesson SHALL display a circular course-completion indicator and a start hint. The hint SHALL animate only when reduced motion is not requested and SHALL disappear while its popover is open.

#### Scenario: Course has no progress

- **WHEN** the active lesson is shown with no completed lessons
- **THEN** its progress ring shows an empty track and the start hint is visible

#### Scenario: Course has partial progress

- **WHEN** some lessons are completed
- **THEN** the active lesson ring shows the completed share of all lessons

#### Scenario: Reduced motion is requested

- **WHEN** the user requests reduced motion
- **THEN** the start hint remains visible without bouncing
