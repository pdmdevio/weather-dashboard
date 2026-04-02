# US-06: Graceful Failure Handling and Retry UX

## Story Type
User-facing reliability story

## User Story
As a user, I want understandable error feedback and a retry option so I can recover from invalid cities, network failures, or API issues.

## Business Value
- Improves trust and usability.
- Satisfies assignment requirement for graceful failure handling.

## Acceptance Criteria
1. Invalid city input results in actionable user feedback.
2. Network/server failures show clear error state.
3. Malformed payload/parse failures show controlled fallback state.
4. Retry action is available and triggers a new request.
5. Error messages are user-friendly and not raw stack traces.

## Dependencies
- US-01
- US-02
- US-03

## Out of Scope
- Telemetry/analytics.
- Offline mode.

## Technical Notes
- Map technical error categories to user-facing messages in one place.
- Keep retry behavior aligned with TanStack Query patterns.

## Definition of Done
- Failure modes are testable and demonstrated in UI.
- Retry flow works for transient failures.
- Lint/build pass.
