# US-02: Weather API Client and Query Integration

## Story Type
Engineering foundation story

## User Story
As a user, I want weather requests to be fetched and cached consistently so loading and refresh behavior is fast and predictable.

## Business Value
- Centralized API error handling.
- Reliable server-state behavior with TanStack Query.

## Acceptance Criteria
1. API client module exists with explicit error categories (network, HTTP, parse).
2. TanStack Query hooks are implemented for current weather and forecast retrieval.
3. Query layer uses parser from US-01 before exposing data to presentation layer.
4. Query states are available for loading, success, empty, and error UI.
5. API key/environment handling is documented for local development.

## Dependencies
- US-01

## Out of Scope
- Final UI composition.
- Favorites behavior.

## Technical Notes
- Keep API request and response mapping inside data layer.
- Keep cache keys explicit and stable.

## Definition of Done
- Client and query hooks implemented.
- Query keys and error strategy are documented.
- Lint/build pass.
