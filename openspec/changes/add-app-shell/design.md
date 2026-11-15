# Design

## Context

See proposal.md — Why. This rev is pre-app-shell, so the shell is re-added here. `src/components/ui/sidebar.tsx` is reset to the upstream shadcn `sidebar` source, then re-given the project's rail geometry, `lg` navigation size, and primary active treatment. The shell layout, navigation, brand header, account menu, and mobile drawer are all part of this change.

## Goals / Non-Goals

**Goals:**

- Reset `sidebar.tsx` to the upstream shadcn source.
- Re-apply the project rail geometry: 4rem rail, 48px rail button, 32px icon.
- Use the `lg` size (`h-12 text-base`) for expanded navigation and the account menu.
- Add the primary active treatment to the `default` variant.

**Non-Goals:**

- Navigation progress feedback from the old line (`12a6e08`).
- Tooltip restyle from the old line (`316b93af`).
- Drag-to-resize, route-level pending skeletons, Shop/Leaderboards content.

## Decisions

**Reset `sidebar.tsx` with the shadcn CLI.**
`pnpm dlx shadcn@latest add sidebar --overwrite` writes the upstream `sidebar.tsx` and rewrites imports to project aliases. Hand-editing was rejected because the CLI guarantees the exact upstream source. The project's geometry and variants are re-applied afterwards.

**Use `lg` and keep the rail box at 48px.**
`sidebarMenuButtonVariants` uses `lg: 'h-12 text-base'`. The base gives the rail `group-data-[collapsible=icon]:size-12!` with `p-2!`, and `SIDEBAR_WIDTH_ICON` is `4rem`, so the rail button is 48×48 with a 32px content box. `nav-items.tsx` and `nav-user.tsx` use `size="lg"`, so expanded and rail rows are both 48px tall; the 32px icons sit at x=16 in both states and nothing moves on collapse. The 32px assets require the 48px box: the upstream 3rem rail with a 32px button leaves only 16px of content after `p-2`, which clamps the images to 16×32.

**Primary active treatment on the `default` variant.**
The `default` variant gains `data-active:border-2 data-active:border-sidebar-primary data-active:bg-sidebar-primary/15 data-active:hover:bg-sidebar-primary/20 data-active:p-1.5 data-active:text-sidebar-primary data-active:hover:text-sidebar-primary data-active:active:text-sidebar-primary group-data-[collapsible=icon]:data-active:p-1.5!`. The rail `p-1.5!` keeps the active content box at 32px (48 − 2×2 border − 2×6 padding). Tailwind v4 wraps `data-*` variants in `:where()`, so the idle `data-active:text-sidebar-primary` has lower specificity than `hover:text-sidebar-accent-foreground`; the `data-active:hover` and `data-active:active` overrides are what keep the active text primary in those states. Uppercase and leading are app-level (`nav-items.tsx`), not part of the variant.

**Interactive background transition excludes padding.**
The menu button transitions `width`, `height`, and `background-color`; `padding` is excluded. The active state swaps a 2px border for 2px of padding, so transitioning padding while the border snaps would move the content 2px on route changes. Background color is paint-only and safe to animate.

**The sidebar state persists in a cookie.**
`SidebarProvider` writes the open state to a cookie so a reload keeps the chosen state. The `_app` guard reads it back before the first render and passes it as `defaultOpen`, so the server and first client render agree and no flash or hydration mismatch occurs.

**Mobile is a sheet, `min(18rem, 75%)` wide.**
Below `md` the sidebar renders through `Sheet`. The Sheet base classes set `w-3/4` with `sm:max-w-sm`, which outrank a plain `w-(--sidebar-width)`. The mobile branch keeps the 75% width and caps it at the width token with `data-[side=left]:max-w-(--sidebar-width)` and `data-[side=right]:max-w-(--sidebar-width)`, plus the `sm:` equivalents to override `sm:max-w-sm`. The drawer is therefore `min(18rem, 75%)`: 18rem on typical phones, 75% on very narrow viewports.

## Risks / Trade-offs

- [Reset changes the rail geometry] → Upstream's 3rem rail cannot fit the 32px assets; the project re-applies 4rem/48px, matching the archived app-shell baseline.
- [Larger rail buttons] → The rail and expanded rows are both 48px, so the column does not move on collapse; the trade-off is a larger collapsed button than upstream.
- [Mobile width is capped at 75%] → On very narrow viewports the drawer uses 75% of the screen instead of the full 18rem, so it never fills the viewport.
