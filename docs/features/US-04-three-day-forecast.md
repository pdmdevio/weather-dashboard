# US-04: 3-Day Forecast Display

## Story Type
User-facing MVP story

## User Story
As a user, I want to see a 3-day forecast for the selected city so I can plan short-term activities.

## Business Value
- Completes the core weather dashboard experience.
- Reuses the normalized weather data model.

## Acceptance Criteria
1. Forecast section renders 3 upcoming days for selected city.
2. Forecast uses normalized data from parser/query layer.
3. Forecast gracefully handles missing optional fields.
4. Forecast loading/error states are consistent with app behavior.
5. Forecast UI uses CSS Modules and remains readable on small screens.

## Dependencies
- US-01
- US-02
- US-03

## Out of Scope
- Extended 7-day/10-day forecast.
- Charts or maps.

## Technical Notes
- Keep forecast rendering in presentation layer only.
- Use date-fns for date formatting.

## Definition of Done
- Forecast UI is integrated and stable.
- Cross-device readability validated manually.
- Lint/build pass.
