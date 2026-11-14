# Tasks

## 1. Sign-out

- [x] 1.1 Make the app shell's sign-out control await the client sign-out call and then navigate to `/sign-in`; verify manually that signing out from `/home` ends on `/sign-in` (manual)
- [x] 1.2 Verify a signed-out visit to `/home` redirects to `/sign-in` (direct URL, not browser back) (manual)

## 2. Auth forms

- [x] 2.1 Verify sign-up blocks submission when the name is empty, the email is malformed, the password is under 8 characters, or the confirmation differs; each case shows a field error (manual)
- [x] 2.2 Verify a valid sign-up creates the account and lands on `/home` (manual)
- [x] 2.3 Verify signing up with an already registered email shows an error and stays on `/sign-up` (manual)
- [x] 2.4 Verify sign-in with wrong credentials shows an error, and with valid credentials lands on `/home` (manual)
- [x] 2.5 Verify the Google and Facebook buttons issue no auth request and keep the visitor on the auth page

## 3. Route guards

- [x] 3.1 Verify an authenticated visit to `/sign-in` and `/sign-up` redirects to `/home` (manual)

## 4. Validation

- [x] 4.1 Run `vp check` and `vp build`; both complete without errors
- [x] 4.2 Run the full manual path: sign up, sign out, sign in, direct `/home` while signed out; every transition matches the spec (manual)

## Workflow follow-up

- Archive the change after the manual verification above passes.
- Confirm the archived `openspec/specs/user-auth/spec.md` contains the four baseline requirements.
