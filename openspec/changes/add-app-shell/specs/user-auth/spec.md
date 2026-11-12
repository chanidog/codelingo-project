# Spec Delta

## Purpose

Extends the authentication contract with the session lookup caching guarantee used by the application shell.

## ADDED Requirements

### Requirement: Session lookups are cached briefly

Session validation for protected routes SHALL be served from a short-lived signed cookie cache so navigation does not query the database on every transition. The cache MUST expire within 60 seconds.

#### Scenario: Repeated navigation

- **WHEN** an authenticated user navigates between protected routes within the cache window
- **THEN** the route guard resolves the session without a database lookup

#### Scenario: Revocation delay

- **WHEN** a session is revoked on another device
- **THEN** this application may continue to accept the cached session until the cache expires, at most 60 seconds
