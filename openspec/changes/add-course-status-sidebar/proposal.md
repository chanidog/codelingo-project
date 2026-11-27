# Proposal

## Why

The authenticated app header has no compact view of the learner’s global streak, points, or health. Adding a self-contained status bar establishes that presentation and the account-wide stats boundary without coupling it to unfinished quiz or persistence rules.

## What Changes

- Add a compact status bar to the right side of the existing app header on every authenticated route.
- Let the status bar query the active course itself, with explicit hydration, loading, error, and empty states.
- When no course is active, show a dashed-plus control linking to course selection.
- Show the active course logo plus global streak, points, and health as compact ghost controls.
- Link the course-logo control to `/home/course-info`; keep the three stat controls as no-op placeholders.
- Render hardcoded v1 values: streak `0`, points `0`, and health `5`.
- Vendor local Fluent-style SVG assets for fire, premium, and heart, including a custom gradient for Fire.
- Keep the lesson path full-width below `md`, cap it at `max-w-lg` from `md` upward, and add a 16rem right sidebar with a small placeholder card when the available content container is at least 50rem wide.

## Capabilities

### New Capabilities

- `learning-stats`: Account-wide streak, points, and health presentation, defaults, accessibility, and future detail-action placeholders.

### Modified Capabilities

- `course-home`: Provide the active-course logo and course-information destination used by the header status controls.
- `app-shell`: Present self-contained course status controls globally in the authenticated app header with explicit loading and empty states.

## Impact

- `src/routes/_app/layout.tsx` — global header status controls.
- `src/routes/_app/home/-components/course-status-bar.tsx` — self-querying status controls and loading skeleton.
- `src/lib/course/queries.ts` — shared active-course query.
- `src/lib/learning-stats.ts` — readonly stats type and hardcoded defaults.
- `public/fire.svg`, `public/premium.svg`, `public/heart.svg` — vendored status icon assets.
