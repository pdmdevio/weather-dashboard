# US-05: Favorites Management with Persistence

## Story Type
User-facing MVP story

## User Story
As a user, I want to save favorite cities and re-select them quickly so I can check frequent locations faster.

## Business Value
- Increases usability and repeat engagement.
- Demonstrates client-state architecture with Zustand.

## Acceptance Criteria
1. User can add selected city to favorites.
2. User can remove a city from favorites.
3. Favorites persist in localStorage and are restored on reload.
4. Duplicate favorites are prevented.
5. Clicking a favorite triggers weather refresh for that city.

## Dependencies
- US-03
- US-04

## Out of Scope
- User accounts/cloud sync.
- Advanced list sorting rules.

## Technical Notes
- Store shared favorites/selection state in Zustand.
- Keep localStorage serialization/parsing defensive.

## Definition of Done
- Favorites list works across refresh cycles.
- State boundaries remain clean (store vs components).
- Lint/build pass.
