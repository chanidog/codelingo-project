# Proposal

## Why

The course home has no compact view of the learner’s global streak, points, or health. Adding a desktop-only status sidebar establishes that presentation and the account-wide stats boundary without coupling the UI to unfinished quiz or persistence rules.

## What Changes

- Add a desktop-only status sidebar to `/home`, hidden below the `lg` breakpoint.
- Keep the existing lesson path at its current width while expanding the page shell for the sidebar.
- Show the active course logo plus global streak, points, and health as four stacked ghost buttons.
- Link the course-logo button to `/home/course-info`; keep the three stat buttons as no-op placeholders.
- Render hardcoded v1 values: streak `0`, points `0`, and health `5`.
- Vendor local Fluent-style SVG assets for fire, star, and heart, including a custom gradient for Fire.
- Use sidebar color tokens for the surface, text, border, and hover states.
- Introduce a global `learning-stats` capability while leaving persistence, mutations, and detailed stats views out of scope.

## Capabilities

### New Capabilities

- `learning-stats`: Account-wide streak, points, and health presentation, defaults, accessibility, and future detail-action placeholders.

### Modified Capabilities

- `course-home`: Add the desktop status sidebar, responsive layout, course-logo action, and integration with global stats presentation.

## Impact

- `src/routes/_app/home/index.tsx` and new home components — responsive layout and status sidebar.
- `src/lib/learning-stats*` — readonly stats type and hardcoded defaults.
- `public/fire.svg`, `public/star.svg`, `public/heart.svg` — vendored status icon assets.
- `src/styles.css` — reuse existing sidebar tokens; no new color tokens expected.
- `src/routes/design-system.tsx` — optional showcase of the status treatment if a reusable primitive is introduced.
