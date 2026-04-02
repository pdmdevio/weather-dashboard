# US-03: City Search and Current Weather Display

## Story Type
User-facing MVP story

## User Story
As a user, I want to search for a city and see current weather details so I can quickly check conditions.

## Business Value
- Delivers first visible end-user value.
- Validates full flow from input to rendered weather result.

## Acceptance Criteria
1. User can enter a city and submit search.
2. UI shows loading state while fetching.
3. UI shows current weather result on success.
4. UI shows clear empty/error feedback when no valid result is available.
5. Component styling uses CSS Modules.

## Dependencies
- US-01
- US-02

## Out of Scope
- Forecast display.
- Favorites management.

## Technical Notes
- Keep form handling and display components separate where practical.
- Avoid embedding fetch/parsing logic in presentational components.

## Definition of Done
- Search flow works end-to-end.
- Current weather card renders normalized data.
- Lint/build pass.
