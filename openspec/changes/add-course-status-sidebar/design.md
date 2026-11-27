# Design

## Context

See `proposal.md` for motivation and the delta specs for behavior. The authenticated app shell already has a fixed 48px header and a left navigation sidebar. The course home uses a full-width lesson column below `md` and a centered `max-w-lg` column from `md` upward. The project vendors multicolor Fluent SVGs under `public/` and renders them with `<img>`.

## Goals / Non-Goals

**Goals:**

- Present global streak, points, and health in the existing app header.
- Keep the status controls self-contained and route-independent.
- Handle IndexedDB-backed loading explicitly without Suspense.
- Preserve the course-home lesson width and existing header height.
- Establish accessible, presentation-only stats defaults.

**Non-Goals:**

- Persisting or mutating stats.
- Defining point awards, health changes, or streak advancement.
- Building stat detail pages.
- Populating the course-home right sidebar or widening the lesson column.
- Adding an icon package or runtime validation layer.

## Decisions

**Keep stats separate from course data.**
Add a small `learning-stats` module containing a readonly TypeScript type and hardcoded defaults. The values are account-wide, so they do not belong in the course manifest or selected-course IndexedDB record.

**Let the status bar query its own data.**
`CourseStatusBar` uses `useQuery` with `activeCourseQueryOptions`, enabled only after hydration. This avoids running IndexedDB and `localStorage` code during SSR. The query key is shared with `/home/courses`, so both consumers reuse the same cached active-course result.

**Handle loading without Suspense.**
Before hydration or while the query is pending, the component renders a compact skeleton sized like the four controls. Query errors render nothing. Missing active courses render a dashed-plus ghost button linking to `/home/courses`. No Suspense boundary or error boundary is required.

**Render globally in the existing header.**
The app shell renders `CourseStatusBar` after the primary header actions on every authenticated route and viewport. The component is right-aligned with `ml-auto` and uses the existing 48px header height. It does not reserve a separate rail or change route content width.

**Add a placeholder course-home sidebar.**
The lesson path is full-width below `md` and remains a centered `max-w-lg` column from `md` upward. When the available content container is at least 50rem wide, the home shell adds a 16rem right sidebar containing a small placeholder card, sticky at `top-0`, without widening the lesson column. The authenticated content wrapper is an inline-size container, so the layout responds to the space remaining beside the app sidebar rather than the viewport width. Status controls remain in the shell header rather than the home content flow.

**Vendor status SVGs locally.**
Add `public/fire.svg`, `public/premium.svg`, and `public/heart.svg`, matching the existing `public/home.svg` pattern. Premium and Heart use Fluent’s Color SVGs. Fire uses the Fluent Filled path with a local `#ff5c35` to `#ffcd0f` linear gradient. Preserve the Microsoft MIT notice with the assets.

**Keep values visible and labels explicit.**
Icons are decorative (`alt=""`). Each button exposes an accessible name containing the stat and value. Health visibly shows `5`, while its accessible name includes “5 out of 5”. Streak and points show `0`.

**Treat stat buttons as placeholders.**
The three stat controls remain focusable and enabled-looking. They do not use `aria-disabled`, do not navigate, and do not change state.

## Risks / Trade-offs

- [Fluent Color icons can lose contrast in dark or forced-color modes] → Keep numeric values visible, provide explicit accessible labels, and verify both themes.
- [The loading skeleton can shift header control width] → Match the skeleton widths to the rendered controls and verify the loaded transition.
- [The active-course query runs on every authenticated route] → React Query shares the cache and `staleTime: Infinity`; only the first mounted consumer performs the read.
- [Nonfunctional stat buttons can confuse users] → Keep the behavior explicitly scoped as v1 placeholder actions and avoid false success feedback.
- [Hardcoded stats reset on reload] → This is intentional for v1; persistence is deferred.

## Migration Plan

- No stored data or API migration is required.
- Rollback removes the status component, stats defaults, and three SVG assets; the existing app header and course-home layout remain valid.
- Existing course records and progress data are unaffected.

## Open Questions

None for v1. Persistence, stat mutation rules, and detail pages are intentionally deferred.
