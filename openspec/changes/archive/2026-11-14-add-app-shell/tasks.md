# Tasks

## 1. Sidebar shell

- [x] 1.1 Add the collapsible sidebar with a 4rem icon rail and persisted state
- [x] 1.2 Add the brand header with a fixed 16px anchor in both states
- [x] 1.3 Add Learn/Shop/Leaderboards navigation with image icons, active styling, and rail tooltips
- [x] 1.4 Add the account menu with theme selection and sign-out; show only the avatar in the rail
- [x] 1.5 Make the sidebar a 18rem sheet below the `md` breakpoint

## 2. Navigation progress

- [x] 2.1 Add a top progress bar driven by router loading state with a 150ms start delay

## 3. Manual verification

- [x] 3.1 Collapse the sidebar, reload, and confirm the collapsed state persists
- [x] 3.2 Confirm the active item shows the border, tint, and primary text in both expanded and rail states
- [x] 3.3 Confirm icons and the brand logo do not shift while the sidebar animates
- [x] 3.4 Resize below `md` and confirm the drawer is 18rem wide
- [x] 3.5 Throttle the network: confirm the bar appears only for slow navigations and completes on arrival (manual)

## 4. Validation

- [x] 4.1 Run `openspec validate add-app-shell --strict`
- [x] 4.2 Run `vp check` and `vp build`

## 5. Workflow follow-up

- [x] 5.1 Archive the change after manual verification passes
