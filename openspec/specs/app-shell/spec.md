# app-shell Specification

## Purpose

Defines the application shell contract for the sidebar: how it collapses, how navigation and its active state are presented, what the brand header and account menu show, and how the shell adapts below the `md` breakpoint.

## Requirements

### Requirement: Sidebar collapses to a persistent icon rail

The sidebar SHALL expand to 16rem and collapse to a 4rem icon rail. The chosen state MUST persist across page reloads.

#### Scenario: Toggle the sidebar

- **WHEN** an authenticated user activates the sidebar trigger
- **THEN** the sidebar moves between the expanded and icon-rail states

#### Scenario: Reload with a collapsed sidebar

- **WHEN** the sidebar is collapsed and the page is reloaded
- **THEN** the sidebar renders collapsed again

#### Scenario: Rail geometry

- **WHEN** the sidebar is collapsed
- **THEN** each navigation button is a 48px square with a 32px icon anchored 16px from the rail edge

### Requirement: Primary navigation reflects the current route

The sidebar SHALL provide Learn (`/home`), Shop (`/shop`), and Leaderboards (`/leaderboards`), each with an icon. Labels SHALL be hidden in the rail and exposed as tooltips, and SHALL render uppercase. In the expanded state, each navigation button SHALL use the `lg` size (`h-12 text-base`, 48px tall).

#### Scenario: Active route

- **WHEN** the user is on `/shop`
- **THEN** the Shop item is marked active and the other items are not

#### Scenario: Rail labels

- **WHEN** the sidebar is collapsed and the user points at a navigation icon
- **THEN** the item label is shown as a tooltip

#### Scenario: Icon stability

- **WHEN** the sidebar moves between expanded and the rail
- **THEN** each navigation icon stays 32px and anchored 16px from the rail edge

#### Scenario: Expanded row size

- **WHEN** the sidebar is expanded
- **THEN** each primary navigation button is 48px tall

### Requirement: Primary navigation shows variant active treatment

The item matching the current route MUST show the active treatment for its variant. The `default` variant uses a primary active treatment: a 2px primary border, a 15% primary tint at rest, primary text, and `p-1.5` padding. While hovered or pressed, the tint deepens to 20% and the text stays primary. The `outline` variant keeps the upstream accent active treatment.

#### Scenario: Default variant active

- **WHEN** a default-variant item matches the current route
- **THEN** it shows the primary border, tint, text, and `p-1.5` padding

#### Scenario: Default variant hover

- **WHEN** a default-variant active item is hovered or pressed
- **THEN** it keeps its primary text and primary tint

#### Scenario: Outline variant active

- **WHEN** an outline-variant item matches the current route
- **THEN** it shows the upstream accent active treatment

### Requirement: Brand header remains anchored

The sidebar header SHALL show the product logo and wordmark. The wordmark MUST be hidden in the rail, and the logo MUST keep the same position in both states.

#### Scenario: Collapse the sidebar

- **WHEN** the sidebar moves from expanded to the rail
- **THEN** the wordmark is hidden and the logo does not shift or shrink

### Requirement: Account menu exposes session actions

The sidebar footer SHALL show the signed-in user's name and email, a theme selector offering light, dark, and system, and a sign-out action. In the rail it SHALL show only the avatar.

#### Scenario: Sign out

- **WHEN** the user chooses sign out from the account menu
- **THEN** the session ends and the user lands on `/sign-in`

#### Scenario: Change the theme

- **WHEN** the user selects light, dark, or system
- **THEN** the application theme updates immediately and persists

#### Scenario: Rail presentation

- **WHEN** the sidebar is collapsed
- **THEN** the account button shows only the avatar

### Requirement: Sidebar adapts below the md breakpoint

Below the `md` breakpoint the sidebar SHALL render as a sheet drawer with a width of `min(18rem, 75%)`.

#### Scenario: Narrow viewport

- **WHEN** the viewport is narrower than the `md` breakpoint and the user opens the sidebar
- **THEN** the sidebar appears as a sheet drawer with a width of `min(18rem, 75%)`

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
