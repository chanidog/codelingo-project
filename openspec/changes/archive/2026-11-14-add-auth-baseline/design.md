# Design

## Context

See proposal.md — Why. The auth flow is assembled from route layouts (`_auth`, `_app`), Better Auth server functions, and route-level form components. Session reads happen on the server through `getSession`, and Better Auth's TanStack Start cookie plugin writes and clears session cookies during server-function calls.

## Goals / Non-Goals

**Goals:**

- Make the current auth behavior explicit and testable.
- Fix sign-out so it both clears the session and leaves the protected area.
- Keep the flow server-rendered without a client-side auth flash.

**Non-Goals:**

- OAuth providers, password reset, email verification, account settings.
- Persisting sessions in a separate store or changing session lifetime.
- The app shell and navigation that host the sign-out control.

## Decisions

**Guard on the server in `beforeLoad`, not with a client `useSession` hook.**
The guard already runs before the route renders and works during SSR, so protected content never flashes. The alternative — gating on a client session hook — needs a loading state and defers the redirect to hydration. Cost: one session lookup per guarded navigation, acceptable at this scale.

**Sign-out awaits the client call, then navigates to `/sign-in`.**
`beforeLoad` does not re-run when only client state changes; it re-runs on navigation, `router.invalidate()`, or reload. Navigating after `await signOut()` makes the `_app` guard observe the cleared session and redirect. Waiting for the promise avoids a race where navigation happens before the cookie mutation completes. `router.invalidate()` alone would re-run the guard but leave the user on the same URL; the redirect is the explicit guarantee the spec requires.

**Keep validation client-side and let the server functions re-check.**
Field rules live in the form schemas so users get immediate feedback, while server functions still reject malformed payloads. This preserves the no-JS multipart form path and avoids duplicating validation messages on the server.

**Leave social buttons inert behind a single TODO.**
No provider configuration exists; rendering the buttons without handlers keeps the layout stable, and the spec pins the "no request" behavior so a future OAuth change is a deliberate one.

## Risks / Trade-offs

- **Stale route context after sign-out** → the explicit navigation re-evaluates the guard; a cross-tab sign-out alone will not redirect the other tab until it navigates.
- **Extra session lookup per guarded navigation** → acceptable for now; revisit if latency shows up in route transitions.
- **Error messages come from Better Auth** → they may be terse or duplicate client messages; the forms surface them as-is rather than mapping every case.
