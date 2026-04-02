# Weather Dashboard Feature Backlog

This document breaks the project plan into implementation-ready user stories.

## How to Use
- Implement stories in priority order unless dependency notes say otherwise.
- Keep each pull request focused on one story when possible.
- Run lint/build/tests after each story implementation.

## Story Map

### Foundation (must be done first)
1. US-01 - Weather data contracts and parser foundation
2. US-02 - Weather API client and query integration

### MVP User Value
3. US-03 - City search and current weather display
4. US-04 - 3-day forecast display
5. US-05 - Favorites management with persistence
6. US-06 - Graceful error handling and retry UX

### Quality and Delivery
7. US-07 - Deterministic unit and integration test coverage
8. US-08 - CI pipeline and quality gates
9. US-09 - Demo and submission artifacts

## Story Files
- [US-01](features/US-01-data-contracts-and-parser.md)
- [US-02](features/US-02-api-client-and-query.md)
- [US-03](features/US-03-city-search-current-weather.md)
- [US-04](features/US-04-three-day-forecast.md)
- [US-05](features/US-05-favorites-persistence.md)
- [US-06](features/US-06-failure-handling-and-retry.md)
- [US-07](features/US-07-test-coverage-with-msw.md)
- [US-08](features/US-08-ci-quality-gates.md)
- [US-09](features/US-09-demo-and-submission.md)

## Architecture Constraints (apply to all stories)
- Use layered component-based architecture.
- Data layer: API client, parser/normalizer, TanStack Query hooks.
- State layer: shared app/UI state in Zustand.
- Presentation layer: React components with CSS Modules.
- Keep network/parsing logic out of presentational components.
