# Weather Dashboard Project Documentation

## Objective
Build a working Weather Dashboard MVP in one week using GitHub Copilot with Claude Sonnet and/or Gemini Pro, while practicing an agentic engineering loop.

The project must include:
- Working MVP application
- Unit and integration tests running in CI
- Short demo recording
- One-page report comparing accepted and rejected AI suggestions and model performance
- Reusable .github/copilot-instructions.md
- Repository link and all required artifacts

## Project Scope
### In Scope
- City search
- Current weather display
- 3-day forecast display
- Favorite cities list with persistence
- Reliable parsing and graceful failure handling
- Mocked API strategy for tests and CI

### Out of Scope
- Authentication
- Maps and advanced charting
- Multi-language localization
- Backend deployment

## Architecture Strategy
For this small-scale weather dashboard, use a layered component-based architecture with explicit separation of concerns.

Layers:
- Data layer: API clients, runtime-safe parsers/normalizers, and TanStack Query hooks.
- State layer: shared UI/app state in Zustand stores.
- Presentation layer: React components styled with CSS Modules.

Do not over-engineer with complex feature-based or micro-frontend style folder structures for this scope.

Use a real weather API for local development and MSW-mocked responses for tests and CI.

### Why this approach
- Preserves realistic development flow
- Removes API flakiness in tests
- Makes CI deterministic and reproducible
- Supports robust failure-mode validation

## 7-Day Delivery Plan
### Day 1: Foundation and Data Contracts
- Define weather domain models for current conditions and 3-day forecast.
- Implement runtime-safe parser/normalizer.
- Build API client with explicit error categories.
- Define favorites storage schema and validation.
- Add API key handling strategy for local development.

### Day 2-3: MVP UI
- Implement city search flow.
- Add loading, success, empty, and error states.
- Build current weather and forecast components.
- Add favorites add/remove/select with localStorage persistence.
- Add graceful failure UX with retry.

### Day 3-4: Test Scaffold and Coverage
- Configure Jest, React Testing Library, jsdom, and MSW.
- Create mock handlers for:
  - Happy path response
  - Missing fields
  - Malformed payload
  - Server error
- Write parser unit tests for schema robustness.
- Write integration tests for end-to-end user flows with mocked API.

### Day 5: CI and Quality Gates
- Add GitHub Actions workflow to run install, lint, build/type-check, and tests.
- Ensure tests in CI never call external API.
- Add coverage reporting and baseline thresholds.

### Day 6: AI Artifacts and Analysis
- Update agent_log with prompt-by-prompt outcomes.
- Create reusable Copilot instruction patterns in .github/copilot-instructions.md.
- Write one-page report comparing Claude Sonnet vs Gemini Pro by task category.

### Day 7: Demo and Submission
- Record demo showing:
  - Successful city search and weather rendering
  - 3-day forecast
  - Favorites behavior
  - Graceful error handling from bad responses
- Finalize README and artifact checklist.
- Prepare final submission package.

## Required Artifact Checklist
- Source code repository with working UI
- Mock backend strategy for tests and CI
- Unit tests for parsing
- Integration tests using mocked responses
- Passing CI workflow
- Demo recording
- agent_log
- REPORT one-page comparison
- .github/copilot-instructions.md

## Testing Strategy
### Unit Tests
Focus area: parser reliability.

Minimum scenarios:
- Valid payload maps to normalized model
- Missing optional fields handled safely
- Missing required fields cause controlled failure
- Type mismatches produce parser errors

### Integration Tests
Focus area: user-visible behavior.

Minimum scenarios:
- Search city and render current weather
- Render 3-day forecast from mock payload
- Save and reselect favorites
- Show graceful error UI for server error and malformed data

## CI Requirements
CI pipeline should run on pull requests and main branch with:
- Install dependencies
- Lint
- Type-check/build
- Tests

CI must be deterministic, mock-driven, and independent of external weather APIs.

## Acceptance Criteria Mapping
- UI renders expected weather and forecast data from mocked payloads.
- Parser is robust against missing/invalid fields.
- Failure handling is visible and graceful.
- Unit and integration tests pass in CI.
- Demo includes both success and failure scenarios.

## Documentation Files To Produce
- README.md
- .github/copilot-instructions.md
- agent_log.md
- REPORT.md
- Demo link or recording file reference

## Model Comparison Guidance
To produce a fair comparison between Claude Sonnet and Gemini Pro:
- Alternate models by task batch (UI, parser, tests, refactor).
- Log suggestion outcome as accepted, edited, or rejected.
- Capture concise rationale for each decision.
- Summarize strengths by task type in REPORT.

## Risk Register
- Risk: API schema mismatch causes runtime failures.
  - Mitigation: parser-first development and strict unit tests.
- Risk: CI flakes due to real API dependency.
  - Mitigation: MSW mock-only test runtime.
- Risk: weak report evidence for model comparison.
  - Mitigation: structured agent_log from day 1.

## Completion Definition
The project is complete when:
- MVP features work end-to-end
- Tests pass locally and in CI
- Failure handling is demonstrated
- All required artifacts are present and submission-ready
