# Tasks

## 1. Course model and catalog

- [x] 1.1 Add Zod schemas for catalogs, manifests, units, lessons, quizzes, questions, and globally unique lesson IDs; verify the current course parses and a synthetic duplicate lesson ID is rejected
- [x] 1.2 Add Minimal Course catalog metadata, manifest, logo, course information, and unit notes; verify `validateCourseCatalog` and `vp build` accept all referenced assets
- [x] 1.3 Add build-time catalog validation; verify production builds run the validator before bundling

## 2. Persistence and course selection

- [x] 2.1 Add IndexedDB course persistence and active-course `localStorage` state; verify stored records parse and `vp check` passes
- [x] 2.2 Add catalog, active-course, and Markdown query options; verify course installation updates the active query and `vp build` passes
- [x] 2.3 Add `/home/courses` with loading, pending, active, error, and empty states; verify the route is generated and the production build succeeds
- [x] 2.4 Add course information and unit notes routes with Markdown rendering; verify routes compile and referenced assets validate

## 3. Course overview and lesson progression

- [x] 3.1 Replace the placeholder home route with ordered unit cards, notes actions, and staggered lesson paths; verify the nested route tree and `vp build` succeed
- [x] 3.2 Add deterministic lesson-path generation; verify `buildUnitLessonPaths` tests cover direction inheritance, one-lesson units, and edge reflection
- [x] 3.3 Add pure lesson-state and course-completion helpers; verify all empty, prefix, gap, unknown-ID, and complete progress cases pass in `vp test`
- [x] 3.4 Add single-open lesson popovers, locked explanations, quiz placeholders, progress ring, and start hint; verify Kitesurf computed styles center the arrow and `vp build` succeeds

## 4. App shell and design system

- [x] 4.1 Add shared route scrolling and sticky sidebar header behavior; verify `vp check` and `vp build` pass
- [x] 4.2 Add Catppuccin theme tokens, locked lesson colors, kebab-case button variants, and bordered dropdown surfaces; verify type checking and production CSS generation succeed
- [x] 4.3 Expand the design system to all 18 UI primitives and theme tokens; verify every `src/components/ui/*.tsx` file is imported and the route builds

## 5. Integration and history

- [x] 5.1 Run `vp check`, `vp test`, and `vp build`; verify formatting, lint, types, all 11 tests, and production builds pass
- [x] 5.2 Split the working copy into six conventional Jujutsu commits; verify the final mixed files match their pre-split backups and `jj status` is clean
- [x] 5.3 Run `openspec validate add-course-home --strict`; verify the change artifacts pass strict validation

## Workflow follow-up

- Manually verify the authenticated `/home` flow in a browser with a real session.
- Archive the change after review to create the main `course-home` spec and update `app-shell`.
