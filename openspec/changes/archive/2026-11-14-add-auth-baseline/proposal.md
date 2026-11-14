# Proposal

## Why

Email authentication is implemented across server functions, route guards, and forms, but no spec records the behavior it must guarantee. Sign-out currently ends the session without navigating, so the user stays on a protected page with stale route context — exactly the kind of regression a written baseline catches.

## What Changes

- Record the email sign-in and sign-up contract, including client-side validation rules.
- Record route protection: unauthenticated users are kept out of `_app` routes, authenticated users are kept out of `_auth` routes.
- Require sign-out to end the session, then send the user to `/sign-in`.
- Keep OAuth entry points inert; social sign-in is explicitly out of scope for this baseline.

## Capabilities

### New Capabilities

- `user-auth`: Email sign-up and sign-in validation, redirection between auth and protected routes, and sign-out behavior.

### Modified Capabilities

<!-- None: openspec/specs/ is empty, so this is a new capability. -->

## Impact

- `src/routes/_auth/` — sign-in and sign-up forms and the auth layout guard
- `src/routes/_app/` — protected layout guard and app shell sign-out entry point
- `src/lib/auth.ts`, `src/lib/auth-client.ts`, `src/lib/session.functions.ts` — Better Auth server/client wiring and session lookups
- No database schema changes and no new dependencies
