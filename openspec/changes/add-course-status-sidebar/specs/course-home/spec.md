# Spec Delta

## ADDED Requirements

### Requirement: Header status controls use active course identity

The course status controls SHALL query the active course and render its logo only when the query succeeds. While hydration or loading is pending, they SHALL show a compact loading skeleton. On error they SHALL render nothing. When no course is active, they SHALL show a dashed-plus control linking to course selection.

#### Scenario: Active course is ready

- **WHEN** the active-course query succeeds
- **THEN** the status controls show the active course logo

#### Scenario: Active course is loading

- **WHEN** hydration or the active-course query is pending
- **THEN** a compact status skeleton appears in the header

#### Scenario: No active course is available

- **WHEN** the query succeeds without a course
- **THEN** a dashed-plus course-selection control appears in the header

#### Scenario: Active course query fails

- **WHEN** the active-course query fails
- **THEN** the course status controls are absent

### Requirement: Course logo control opens course information

The course-logo control SHALL be a compact ghost button containing only the 32px active-course logo. It SHALL link to `/home/course-info` and expose the accessible name “Course information”.

#### Scenario: Activate the course logo

- **WHEN** the user activates the course-logo control
- **THEN** the course information page opens

### Requirement: Course home preserves its lesson column width

The course home SHALL keep its lesson content full-width below `md` and in a centered `max-w-lg` column from `md` upward. When the available content container is at least 50rem wide, it SHALL render a 16rem right sidebar containing a small placeholder card that is sticky at `top-0`. The sidebar SHALL NOT widen the lesson column.

#### Scenario: Open the course home with enough available width

- **WHEN** an authenticated user opens `/home` with at least 50rem of available content width
- **THEN** the lesson path remains `max-w-lg` and the right sidebar with its small placeholder card appears at `top-0`

#### Scenario: Open the course home with limited available width

- **WHEN** an authenticated user opens `/home` with less than 50rem of available content width
- **THEN** the right sidebar is hidden and the lesson path uses the available width

#### Scenario: Cross the sidebar container threshold

- **WHEN** the available content width crosses the 50rem threshold
- **THEN** the sidebar track and gap collapse smoothly while the fixed-width sidebar slides right and is clipped unless reduced motion is requested
