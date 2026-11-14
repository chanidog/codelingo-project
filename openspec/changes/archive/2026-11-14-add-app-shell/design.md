# Design

## Context

See proposal.md — Why. The shell is a `SidebarProvider` wrapping a collapsible `Sidebar` and a `SidebarInset` that renders the header trigger and the routed page. Navigation uses plain router `Link`s with `activeProps`. The progress bar is driven from router loading state at the root so it also covers authentication navigations.

## Goals / Non-Goals

**Goals:**

- Make the current shell behavior explicit and testable.
- Keep rail geometry stable while the sidebar animates between states.
- Give visible feedback for slow navigations without flashing on instant ones.

**Non-Goals:**

- Drag-to-resize or arbitrary sidebar widths.
- Route-level pending components or suspense fallbacks.
- Menu, notification, or workspace switchers.

## Decisions

**Two fixed widths, no free resizing.**
Expanded is `16rem`; the icon rail is `4rem` with 48px square buttons and 32px icons. A drag handle was considered and rejected: the rail only toggles, and the second axis of layout bugs (padding, borders, icon anchoring) is not worth it yet.

**Icons are left-anchored, not centered.**
`SidebarGroup p-2` (8px) plus button `p-2` (8px) puts every icon at 16px from the rail edge in both states. Centering the icon plus label group while expanded means the icon slides during the 200ms width transition. The brand logo uses the same 16px anchor (`SidebarHeader p-2` + header row padding) so header and nav stay aligned.

**Active state uses a border with compensated padding.**
Active items get a 2px primary border, 15% primary tint, and primary text. Because a border consumes the content box, expanded active items drop to `p-1.5` (6px) and the collapsed rail active state uses `group-data-[collapsible=icon]:data-active:p-1.5!` so the icon still gets a 32px box at a 16px anchor. An inset ring was the alternative; a border was kept because it matches the panel edge treatment used elsewhere.

**The sidebar state persists in a cookie.**
`SidebarProvider` writes the open state to a cookie so a reload keeps the chosen state. The `_app` guard reads it back before the first render — `getCookie` on the server, `document.cookie` on the client through `createIsomorphicFn` — and passes it as `defaultOpen`, so the server and first client render agree and no flash or hydration mismatch occurs. Session storage was rejected: the shell would flicker back to expanded on a new tab.

**Mobile is a sheet, 18rem wide.**
Below `md` the sidebar renders through `Sheet`. The Sheet base classes set `w-3/4` with `sm:max-w-sm`, which outranks the sidebar width token on specificity, so the mobile branch adds `data-[side=left]:w-(--sidebar-width)` (and the right-side equivalent) to make the declared 18rem the actual width.

**Navigation progress is derived from router loading state.**
`useRouterState({ select: state => state.isLoading })` survives `beforeLoad` redirects, which the event-based alternative does not. The bar starts after a 150ms timer so fast navigations never flash, then calls `done()` when loading settles. Hover preloads do not set loading state, so intent preloading does not show the bar. `@bprogress/core` is used instead of the React wrapper because the router glue is still required either way and a singleton avoids re-rendering a provider.

**Session validation is cookie-cached.**
Better Auth's `session.cookieCache` is enabled with `maxAge: 60`, so repeated navigations do not round-trip to the database. The cost is documented: a session revoked elsewhere may be accepted for up to 60 seconds, and sensitive operations should bypass the cache.
