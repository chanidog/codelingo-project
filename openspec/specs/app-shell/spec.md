# app-shell Specification

## Purpose

Defines the application shell contract: how the sidebar collapses, how navigation and its active state are presented, what the brand header and account menu show, how the shell adapts below the `md` breakpoint, and how navigation progress is surfaced.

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

The sidebar SHALL provide Learn (`/home`), Shop (`/shop`), and Leaderboards (`/leaderboards`), each with an icon. The item matching the current route MUST show the active treatment: a 2px primary border, a 15% primary tint, and primary text. Labels SHALL be hidden in the rail and exposed as tooltips.

#### Scenario: Active route

- **WHEN** the user is on `/shop`
- **THEN** the Shop item is marked active and the other items are not

#### Scenario: Rail labels

- **WHEN** the sidebar is collapsed and the user points at a navigation icon
- **THEN** the item label is shown as a tooltip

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

Below the `md` breakpoint the sidebar SHALL render as a sheet drawer exactly 18rem wide.

#### Scenario: Narrow viewport

- **WHEN** the viewport is narrower than the `md` breakpoint and the user opens the sidebar
- **THEN** the sidebar appears as an 18rem-wide sheet drawer

### Requirement: Slow navigations show progress feedback

A top progress bar SHALL start only for navigations that take longer than roughly 150ms, MUST complete when the navigation settles, and MUST NOT appear for preloaded or instant navigations.

#### Scenario: Slow navigation

- **WHEN** a navigation takes longer than 150ms
- **THEN** the progress bar appears and completes when the destination is ready

#### Scenario: Instant navigation

- **WHEN** a navigation settles before 150ms
- **THEN** the progress bar never appears

#### Scenario: Preload

- **WHEN** the router preloads a route on intent without navigating
- **THEN** the progress bar does not appear
