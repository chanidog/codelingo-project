# Proposal

## Why

This rev is pre-app-shell, so the shell must be re-added here. `src/components/ui/sidebar.tsx` also accumulated `!important` padding overrides and hardcoded rail literals during customization, so it is reset to the upstream shadcn `sidebar` component. The project's rail geometry and an `lg` size are then re-applied so the 32px navigation assets fit. The verified content and layout are retained.

## What Changes

- Re-add the app shell on this rev: `SidebarProvider` layout, sidebar, brand header, primary navigation, account menu, and mobile sheet.
- Restore `src/routes/_app/-components/app-sidebar.tsx`, `nav-items.tsx`, `nav-user.tsx`, `layout.tsx`, `use-app-session.ts`, `avatar.tsx`, and the navigation SVG assets.
- Reset `src/components/ui/sidebar.tsx` to upstream `@shadcn/sidebar` with the shadcn CLI, then re-apply the project rail geometry and variants.
- Use the `lg` size (`h-12 text-base`) for expanded navigation and the account menu, with a 4rem rail and 48px rail buttons so the 32px icons fit.
- Add a primary active treatment to the `default` variant: a 2px primary border, a 15% primary tint (20% on hover), primary text in every state, and `p-1.5` padding.
- Record the sidebar shell contract as the `app-shell` capability.

## Capabilities

### New Capabilities

- `app-shell`: Sidebar layout, navigation, brand header, account menu, and responsive drawer.

### Modified Capabilities

<!-- None. -->

## Impact

- `src/components/ui/sidebar.tsx` — reset to upstream, then re-apply the 4rem/48px rail geometry, the `lg` size, and the primary active treatment.
- `src/components/ui/avatar.tsx`, `sheet.tsx`, `skeleton.tsx`, `tooltip.tsx` — shell dependencies.
- `src/routes/_app/layout.tsx`, `src/routes/_app/-components/*` — shell composition and navigation.
- `src/styles.css` — sidebar tokens.
- `src/hooks/use-app-session.ts` — session hook.
- `public/home.svg`, `store.svg`, `leaderboards.svg` — navigation icons.
- `openspec/changes/add-app-shell/` — this change.

## Out of Scope

- Navigation progress feedback from the old line (`12a6e08`).
- Tooltip restyle from the old line (`316b93af`).
- Drag-to-resize for the sidebar.
- Route-level pending skeletons or suspense fallbacks.
- Content for the Shop and Leaderboards routes.
