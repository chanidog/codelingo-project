# Design

## Context

See `proposal.md` for motivation and the delta specs for behavior. The course home currently renders a single `max-w-xl` column and has no learner stats model. The app sidebar already vendors multicolor Fluent SVGs under `public/` and renders them with `<img>`, establishing the project’s icon-asset pattern.

## Goals / Non-Goals

**Goals:**

- Add the desktop status sidebar without changing the lesson path’s width.
- Establish a global, presentation-only stats shape with accessible defaults.
- Match the existing sidebar theme and vendored SVG icon approach.
- Keep all stat actions and future data rules outside v1.

**Non-Goals:**

- Persisting or mutating stats.
- Defining point awards, health changes, or streak advancement.
- Building stat detail pages.
- Rendering the sidebar below `lg`.
- Adding an icon package or runtime validation layer.

## Decisions

**Keep stats separate from course data.**
Add a small `learning-stats` module containing a readonly TypeScript type and hardcoded defaults. The values are account-wide, so they do not belong in the course manifest or selected-course IndexedDB record. The UI imports the defaults directly; no query or storage layer is introduced.

**Expand the shell, not the lesson column.**
The home page uses a wider `max-w-5xl` shell at `lg` and above. The existing lesson content remains in a `max-w-xl` column, while a `w-48` aside occupies the right column. The aside is sticky at `top-24` and omitted below `lg`.

**Build a dedicated home status component.**
A `CourseStatusSidebar` component owns the `aside`, the four ghost controls, and their accessible labels. The course-logo control uses the existing router `Link` and `/home/course-info` route. Streak, points, and health render as plain buttons without click handlers.

**Reuse sidebar tokens.**
The aside uses `bg-sidebar`, `text-sidebar-foreground`, and `border-sidebar-border`. Ghost controls use sidebar foreground text and sidebar accent hover colors. No new global color tokens are required.

**Vendor status SVGs locally.**
Add `public/fire.svg`, `public/star.svg`, and `public/heart.svg`, matching the existing `public/home.svg` pattern. Star and Heart use Fluent’s Color SVGs. Fire uses the Fluent Filled path with a local `#ff5c35` to `#ffcd0f` linear gradient. Preserve the Microsoft MIT notice with the assets. This avoids adding `@fluentui/react-icons` for three icons.

**Keep values visible and labels explicit.**
Icons are decorative (`alt=""`). Each button exposes an accessible name containing the stat and value. Health visibly shows `5`, while its accessible name includes “5 out of 5”. Streak and points show `0`. Visible values prevent the Color icons from being the sole communication channel.

**Treat stat buttons as placeholders.**
The three stat controls remain focusable and enabled-looking. They do not use `aria-disabled`, do not navigate, and do not change state. This matches the project’s existing placeholder-action pattern while keeping future detail routes easy to wire.

**Render only after course data is ready.**
The sidebar is part of the loaded course-home branch. It does not add a second loading skeleton or placeholder state.

## Risks / Trade-offs

- [Fluent Color icons can lose contrast in dark or forced-color modes] → Keep numeric values visible, provide explicit accessible labels, and verify both themes.
- [Nonfunctional stat buttons can confuse users] → Keep the behavior explicitly scoped as v1 placeholder actions and avoid navigation or false success feedback.
- [Hardcoded stats reset on reload] → This is intentional for v1; persistence is deferred to the stats data feature.
- [The wider shell can shift header alignment] → Keep the lesson column width unchanged and visually verify header, sidebar, and lesson path together at `lg`.
- [The sidebar appears only after loading] → Accept the layout shift rather than duplicating loading UI; verify it does not cause a large content jump.

## Migration Plan

- No stored data or API migration is required.
- Rollback removes the status component, stats defaults, and three SVG assets; the existing course-home layout remains valid.
- Existing course records and progress data are unaffected.

## Open Questions

None for v1. Persistence, stat mutation rules, and detail pages are intentionally deferred.
