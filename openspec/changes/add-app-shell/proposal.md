# Proposal

## Why

The application shell has been rebuilt around a collapsible sidebar, per-route active styling, a responsive drawer, and a top navigation progress bar, but no spec records the behavior it must guarantee. Rail geometry, persistence, active-state treatment, and the progress threshold are all easy to regress silently.

Session lookups were also changed to use a short-lived cookie cache so every protected navigation no longer queries the database. That changes revocation timing, which belongs in the auth contract.

## What Changes

- Record the collapsible sidebar: expanded and icon-rail widths, fixed icon anchoring, and persisted state.
- Record primary navigation: routes, icons, active-route treatment, and rail tooltips.
- Record the brand header and account menu behavior, including the collapsed-rail presentation.
- Record the responsive behavior: a sheet drawer below the `md` breakpoint.
- Record navigation progress feedback: a delayed top bar that completes when navigation settles.
- Record session lookup caching as a `user-auth` addition, including its staleness tradeoff.

## Capabilities

### New Capabilities

- `app-shell`: Sidebar layout, navigation, brand header, account menu, responsive drawer, and navigation progress feedback.

### Modified Capabilities

- `user-auth`: Adds the session lookup caching guarantee.

## Impact

- `src/components/ui/sidebar.tsx` — shell primitives, width tokens, active-button variants
- `src/routes/_app/layout.tsx`, `src/routes/_app/-components/*` — shell composition and navigation
- `src/components/nav-progress.tsx`, `src/routes/__root.tsx` — navigation progress feedback
- `src/styles.css` — sidebar tokens and progress bar theming
- `src/lib/auth.ts` — session cookie cache
- One new dependency: `@bprogress/core`

## Out of Scope

- Drag-to-resize for the sidebar.
- Route-level pending skeletons or suspense fallbacks.
- Content for the Shop and Leaderboards routes.
