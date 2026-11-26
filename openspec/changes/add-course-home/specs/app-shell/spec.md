# Spec Delta

## ADDED Requirements

### Requirement: App content scrolls independently of the shell header

The authenticated app shell SHALL keep its top header fixed while route content scrolls in a separate scroll region. The scroll region SHALL preserve the existing content spacing and overflow behavior.

#### Scenario: Scroll a long route

- **WHEN** an authenticated user scrolls a route taller than the viewport
- **THEN** the route content moves while the app header remains in place

#### Scenario: Navigate between routes

- **WHEN** the user navigates to another route
- **THEN** the new route begins in the shared scroll region without a stale scrollbar

### Requirement: Sidebar header remains anchored while navigation scrolls

The sidebar header SHALL remain visible at the top of the sidebar when sidebar content scrolls. Its background SHALL prevent underlying navigation content from showing through.

#### Scenario: Sidebar content overflows

- **WHEN** sidebar content exceeds the available height and the sidebar scrolls
- **THEN** the sidebar header stays anchored above the scrolling navigation content
