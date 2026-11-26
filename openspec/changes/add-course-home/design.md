# Design

## Context

See `proposal.md` for motivation and `specs/course-home/spec.md` for the behavior contract. The implementation replaces the placeholder Learn route with a catalog, persisted course snapshot, Markdown pages, and sequential lesson UI. The app shell also gains a shared scroll region and an anchored sidebar header.

## Goals / Non-Goals

**Goals:**

- Keep course selection and metadata available across reloads without a server-side course store.
- Validate course structure and referenced assets before they reach users.
- Keep Markdown authoring separate from the course manifest.
- Derive lesson state and layout from pure, testable functions.
- Preserve the existing app-shell navigation and responsive drawer behavior.

**Non-Goals:**

- Normalized course/unit/lesson/quiz database records.
- A browser SQL runtime or database migration framework.
- Real quiz routes, answers, scoring, or persisted quiz completion.
- Offline caching of Markdown text.
- Community course authoring or dynamic course installation.

## Decisions

**Store one assembled course snapshot in IndexedDB.**
Selection fetches and validates the nested manifest, then stores the complete course plus `chosenAt` under its course ID. The active course ID lives in `localStorage`. This preserves the existing route-read pattern and avoids multi-store joins. Separate records and PGlite were rejected because the current UI reads one course snapshot and has no relational query requirement.

**Validate content with Zod at runtime and during builds.**
The same manifest schema guards fetched course data, stored records, and the build validator. The validator also checks catalog identity, expected asset paths, and file existence. This prevents a course from installing successfully and failing later in the overview or Markdown page.

**Keep Markdown in separate public assets.**
The manifest stores course-information and unit-notes paths. Markdown is fetched by a query keyed by course ID, revision, and path. Storing paths instead of text keeps authoring files independent while allowing revision-aware cache invalidation.

**Model progression as pure functions over completed lesson IDs.**
`getLessonStates` walks units and lessons in order, marks completed IDs, unlocks the first incomplete lesson, and locks later incomplete lessons. `getCourseCompletion` returns completed lessons divided by total lessons. The page currently passes an empty completed set because quiz completion is not implemented.

**Generate the staggered path deterministically.**
The first lesson starts at offset zero. Each subsequent lesson inherits the previous movement direction and reflects at offsets ±2. Direction carries across unit boundaries, so the path remains continuous without connector lines.

**Use one controlled popover and explicit lesson states.**
Each lesson has its own popover instance, while `openLessonId` enforces one open popover at a time. Completed lessons use a check icon and secondary colors. Unlocked and locked lessons use a filled star; locked lessons use dedicated locked tokens. Locked popovers explain the prerequisite and keep the quiz action as a no-op placeholder.

**Render progress as an SVG ring around the active lesson.**
The ring uses a border-colored track and secondary-colored arc with rounded caps. Its accessible value is the completed share of all lessons. The active wrapper reserves enough layout space for the ring, and its popover offset accounts for the added geometry.

**Keep the start hint decorative and motion-safe.**
The hint is a single absolutely positioned bubble with a rotated-square arrow. It uses `motion-safe:animate-bounce`, remains static under reduced motion, never intercepts pointer events, and hides while its popover is open.

**Move route scrolling into the app shell.**
The shell header stays outside a shared `ScrollArea`, while route content scrolls beneath it. The sidebar header becomes sticky with an opaque sidebar background. This fixes stale scrollbar behavior after navigation and prevents sidebar content from showing through the header.

**Use Catppuccin tokens for theme colors.**
Light mode uses Latte values and dark mode uses Frappé values. Lesson-locked colors are separate semantic tokens. Dark primary, secondary, and destructive colors are darkened variants derived from their Frappé accents.

## Risks / Trade-offs

- [Stored snapshots can become stale] → Course revisions identify updates; users must reselect a course after a revision bump.
- [Strict stored schema rejects older development records] → Clear the local `codelingo` database or reselect the current course revision.
- [Markdown is not stored in IndexedDB] → Course metadata survives reloads, but Markdown pages still require the referenced asset to be reachable.
- [Progress is not persisted yet] → Only the first lesson is unlocked until quiz completion storage is implemented.
- [Build validation covers official courses only] → Community or external course loaders need equivalent runtime validation before installation.
- [The start hint is absolutely positioned] → It can overlap nearby content when the active lesson is not the first; future lessons may need collision-aware placement.
- [Quiz action is a placeholder] → It must be wired to the first quiz route when quiz flows exist.

## Migration Plan

- No released course-storage format exists, so no production data migration is required.
- Existing local development records can be cleared by deleting the `codelingo` IndexedDB database and selecting Minimal Course again.
- Rollback is a revert of the feature commits; no server-side course data is affected.

## Open Questions

- Where should quiz completion persist, and what event marks a lesson complete?
- Should Markdown text be cached for fully offline reading?
- Should the quiz action continue opening the first quiz directly or route through a quiz chooser?
