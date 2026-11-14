# user-auth Specification

## Purpose

Defines the email authentication contract: how accounts are created and signed in, how protected and auth routes redirect, and what sign-out guarantees.

## Requirements

### Requirement: Sign-up validates account details

The sign-up form SHALL require a name, a valid email address, and a password of at least 8 characters. A password confirmation MUST match the password before submission.

#### Scenario: Valid sign-up

- **WHEN** a visitor submits a name, a valid unused email, a password of 8 or more characters, and a matching confirmation
- **THEN** an account is created and the visitor is sent to `/home` as an authenticated user

#### Scenario: Confirmation mismatch

- **WHEN** the confirmation does not match the password
- **THEN** the form shows an error on the confirmation field and no account is created

#### Scenario: Invalid field values

- **WHEN** the name is empty, the email is malformed, or the password is shorter than 8 characters
- **THEN** the form shows an error on the affected field and no request creates an account

#### Scenario: Existing email

- **WHEN** the submitted email already belongs to an account
- **THEN** the form shows an error and the visitor stays on the sign-up page

### Requirement: Sign-in authenticates with email and password

The sign-in form SHALL require a valid email address and a non-empty password.

#### Scenario: Valid credentials

- **WHEN** a visitor submits credentials for an existing account
- **THEN** the visitor is sent to `/home` as an authenticated user

#### Scenario: Invalid credentials

- **WHEN** the credentials do not match an existing account
- **THEN** the form shows an error and the visitor stays on the sign-in page

### Requirement: Routes redirect based on session state

Protected application routes SHALL require an authenticated session. Authentication routes SHALL require an unauthenticated visitor.

#### Scenario: Unauthenticated access to a protected route

- **WHEN** a visitor without a session requests `/home`
- **THEN** the visitor is redirected to `/sign-in`

#### Scenario: Authenticated access to an auth route

- **WHEN** an authenticated user requests `/sign-in` or `/sign-up`
- **THEN** the user is redirected to `/home`

### Requirement: Sign-out ends the session and leaves the app

Signing out SHALL invalidate the current session and send the user to `/sign-in`.

#### Scenario: Sign out from a protected page

- **WHEN** an authenticated user signs out
- **THEN** the session is cleared and the user is redirected to `/sign-in`

#### Scenario: Return after sign out

- **WHEN** a signed-out user navigates back to `/home`
- **THEN** the user is redirected to `/sign-in`

### Requirement: Social sign-in remains unavailable

Social sign-in entry points SHALL NOT start an authentication flow until OAuth support is implemented.

#### Scenario: Social button activation

- **WHEN** a visitor activates a Google or Facebook sign-in button
- **THEN** no authentication request is made and the visitor stays on the auth page

### Requirement: Session lookups are cached briefly

Session validation for protected routes SHALL be served from a short-lived signed cookie cache so navigation does not query the database on every transition. The cache MUST expire within 60 seconds.

#### Scenario: Repeated navigation

- **WHEN** an authenticated user navigates between protected routes within the cache window
- **THEN** the route guard resolves the session without a database lookup

#### Scenario: Revocation delay

- **WHEN** a session is revoked on another device
- **THEN** this application may continue to accept the cached session until the cache expires, at most 60 seconds
