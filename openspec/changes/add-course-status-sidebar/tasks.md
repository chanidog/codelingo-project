# Tasks

## 1. Global stats defaults

- [ ] 1.1 Add a readonly `LearningStats` type and hardcoded defaults with streak `0`, points `0`, health `5`, and max health `5`; verify a unit test asserts the exact values
- [ ] 1.2 Keep the stats module free of storage, mutation, and runtime validation; verify `vp check` reports no type errors

## 2. Status icon assets

- [ ] 2.1 Add local `public/fire.svg`, `public/star.svg`, and `public/heart.svg`; verify each file is valid SVG and renders at 24px
- [ ] 2.2 Apply the custom orange-to-yellow gradient to Fire and preserve the Fluent MIT notice; verify Star and Heart retain their Color gradients and Fire uses `#ff5c35` to `#ffcd0f`

## 3. Status sidebar component

- [ ] 3.1 Add a `CourseStatusSidebar` component with a `Course status` landmark and sidebar theme tokens; verify `vp check` passes
- [ ] 3.2 Render the course-logo ghost button linking to `/home/course-info`; verify activation opens the course information page
- [ ] 3.3 Render independent streak, points, and health ghost buttons with visible values and accessible labels; verify a keyboard and screen-reader pass announces the expected names
- [ ] 3.4 Keep stat buttons focusable and enabled-looking with no click behavior; verify clicking or keyboard-activating each stat leaves the view unchanged

## 4. Course-home integration

- [ ] 4.1 Expand the desktop home shell to `max-w-5xl` while keeping the lesson column at `max-w-xl`; verify the lesson path width is unchanged at `lg`
- [ ] 4.2 Add the `w-48` sticky sidebar at `top-24` and hide it below `lg`; verify desktop and narrow viewport layouts in a browser
- [ ] 4.3 Render the sidebar only after the active course loads; verify no sidebar or sidebar skeleton appears during loading
- [ ] 4.4 Verify light and dark themes use sidebar surface, foreground, border, accent, and accent-foreground tokens without new global color tokens

## 5. Integration verification

- [ ] 5.1 Run `vp check`, `vp test`, and `vp build`; verify formatting, lint, types, tests, and production build pass
- [ ] 5.2 Run `openspec validate add-course-status-sidebar --strict`; verify the change remains valid
- [ ] 5.3 Manually verify logo navigation, stat no-op behavior, health label, responsive visibility, sticky positioning, and theme contrast; record results in the linked Plane work item

## Workflow follow-up

- Archive the change after implementation and manual verification pass.
- Sync `learning-stats` and `course-home` into the main specs.
