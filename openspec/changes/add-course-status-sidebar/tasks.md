# Tasks

## 1. Global stats defaults

- [x] 1.1 Add a readonly `LearningStats` type and hardcoded defaults with streak `0`, points `0`, health `5`, and max health `5`; verify a unit test asserts the exact values
- [x] 1.2 Keep the stats module free of storage, mutation, and runtime validation; verify `vp check` reports no type errors

## 2. Status icon assets

- [x] 2.1 Add local `public/fire.svg`, `public/premium.svg`, and `public/heart.svg`; verify each file is valid SVG and renders at 24px
- [x] 2.2 Apply the custom orange-to-yellow gradient to Fire and preserve the Fluent MIT notice; verify Premium and Heart retain their Color gradients and Fire uses `#ff5c35` to `#ffcd0f`

## 3. Header status component

- [x] 3.1 Add a `CourseStatusBar` group with compact ghost controls and no separate card surface; verify `vp check` passes
- [x] 3.2 Render the course-logo ghost button linking to `/home/course-info`; verify the route target and accessible name
- [x] 3.3 Render independent streak, points, and health controls with visible values and accessible labels; verify the expected labels, health value, and yellow/sky/maroon foregrounds
- [x] 3.4 Keep stat buttons focusable and enabled-looking with no click behavior; verify clicking or keyboard-activating each stat leaves the view unchanged

## 4. App-shell integration

- [x] 4.1 Query the active course inside `CourseStatusBar` with hydration gating; verify no IndexedDB access occurs before hydration
- [x] 4.2 Render a compact loading skeleton while pending, nothing on error, and a dashed-plus course-selection control when no course is active; verify all states without Suspense
- [x] 4.3 Render the status bar globally on authenticated routes and all viewports without increasing the 48px header height; verify `/home`, `/shop`, narrow widths, and sidebar-width matching
- [x] 4.4 Keep the course-home lesson column full-width below `md` and at `max-w-lg` from `md` upward; verify light/dark header styling without new global color tokens
- [x] 4.5 Add a 16rem right sidebar with a small placeholder card to the course home, sticky at `top-0`, visible when the available content container is at least 50rem wide, and animated across that threshold with reduced-motion support

## 5. Integration verification

- [x] 5.1 Run `vp check`, `vp test`, and `vp build`; verify formatting, lint, types, tests, and production build pass
- [x] 5.2 Run `openspec validate add-course-status-sidebar --strict`; verify the change remains valid
- [ ] 5.3 Manually verify logo navigation, stat no-op behavior, health label, loading skeleton, no-course plus action with global stats still visible, mobile visibility, global route placement, and theme contrast; record results in the linked Plane work item

## Workflow follow-up

- Archive the change after implementation and manual verification pass.
- Sync `learning-stats`, `course-home`, and `app-shell` into the main specs.
