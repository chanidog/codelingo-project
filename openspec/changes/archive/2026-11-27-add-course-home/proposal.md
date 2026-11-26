# Proposal

## Why

The Learn area was a placeholder with no course catalog, persisted selection, or lesson progression. Users need a local-first course home that validates course content, survives reloads, and clearly communicates which lesson is available next.

## What Changes

- Add a validated course catalog and nested course manifest format, including units, lessons, quizzes, questions, and Markdown asset paths.
- Add the Minimal Course catalog entry, logo, course information, and unit notes.
- Persist the selected course snapshot in IndexedDB and the active course ID in `localStorage`.
- Add `/home/courses` with loading, active, pending, error, and empty states.
- Replace the placeholder `/home` page with a unit overview, staggered lesson path, course information, and unit notes.
- Add sequential lesson states: completed lessons show a check, the first incomplete lesson is unlocked, and later lessons are locked.
- Add lesson popovers, quiz placeholders, a course-completion ring, and an animated start hint.
- Validate catalog identity and referenced assets during production builds.
- Stabilize app-shell scrolling and keep the sidebar header anchored.
- Expand the development design system to showcase every installed UI primitive.

## Capabilities

### New Capabilities

- `course-home`: Course catalog, selection persistence, course overview, Markdown content, and sequential lesson progression.

### Modified Capabilities

- `app-shell`: Add independent content scrolling and an anchored sidebar header while preserving the existing navigation and responsive drawer contract.

## Impact

- `src/lib/course/*` — schemas, IndexedDB storage, queries, lesson paths, and progression rules.
- `public/courses/*` — catalog, Minimal Course manifest, logo, and Markdown assets.
- `scripts/validate-course-catalog.ts` and `vite.config.ts` — build-time content validation.
- `src/routes/_app/home*` — course selection, overview, information, and notes routes.
- `src/components/ui/*` — course primitives, popover, locked button state, and scroll area.
- `src/routes/_app/layout.tsx` and `src/components/ui/sidebar.tsx` — shell scrolling and header behavior.
- `src/styles.css` — Catppuccin Latte/Frappé theme tokens and lesson-state colors.
- `src/routes/design-system.tsx` — complete component and token showcase.
