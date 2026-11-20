# Tasks

## 1. Restore the app shell from the old line

- [x] 1.1 Restore `src/routes/_app/-components/`, `src/routes/_app/layout.tsx`, `src/routes/_app/home.tsx`, `src/routes/_app/shop.tsx`, `src/routes/_app/leaderboards.tsx`, `src/hooks/use-app-session.ts`, `src/components/ui/avatar.tsx`, and `public/home.svg`, `public/store.svg`, `public/leaderboards.svg` from `yw` (80fd2ae); verify the component files exist
- [x] 1.2 Run `vp install` if any new dependencies are required; verify the project still builds

## 2. Reset the sidebar component

- [x] 2.1 Run `pnpm dlx shadcn@latest add sidebar --overwrite`; verify the reset at this checkpoint (`SIDEBAR_WIDTH_ICON = '3rem'`, `group-data-[collapsible=icon]:size-8!`, `p-2!`, no uppercase bold); the project re-applies its 4rem/48px geometry in 3.1
- [x] 2.2 Revert `button.tsx`, `input.tsx`, and `separator.tsx` if the CLI overwrote project customizations; verify the project variants are intact

## 3. Re-apply the sidebar changes

- [x] 3.1 Add `lg: 'h-12 text-base'`, set `SIDEBAR_WIDTH_ICON = '4rem'`, and give the base `group-data-[collapsible=icon]:size-12!`; switch `nav-items.tsx` and `nav-user.tsx` to `size="lg"`; verify 48px expanded rows and 48px rail buttons with 32px icons at x=16
- [x] 3.2 Add the primary active treatment to the `default` variant (`data-active:border-2 data-active:border-sidebar-primary data-active:bg-sidebar-primary/15 data-active:hover:bg-sidebar-primary/20 data-active:p-1.5 data-active:text-sidebar-primary data-active:hover:text-sidebar-primary data-active:active:text-sidebar-primary group-data-[collapsible=icon]:data-active:p-1.5!`); verify the active state renders
- [x] 3.3 Use `transition-[width,height,background-color]` on the menu button (no `padding`); verify active-state changes do not shift the content

## 4. Validation

- [x] 4.1 Run `openspec validate add-app-shell --strict`; verify it passes
- [x] 4.2 Run `vp check`; verify format, lint, and typecheck pass
- [x] 4.3 Run `vp build`; verify the production build succeeds

## 5. Manual verification

- [x] 5.1 Collapse the sidebar, reload, and verify the collapsed state persists
- [x] 5.2 Verify the active item on the default variant shows the 2px primary border, 15% tint, and primary text
- [x] 5.3 Verify icons and the brand logo do not shift while the sidebar animates
- [x] 5.4 Resize below `md` and verify the drawer is `min(18rem, 75%)` wide

## Workflow follow-up

- Archive the change after review and manual verification pass.
