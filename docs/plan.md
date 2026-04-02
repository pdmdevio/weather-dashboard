## Plan: Weather Dashboard Assignment MVP

Build a React + TypeScript weather dashboard with robust parsing, graceful error handling, and deterministic test coverage (unit + integration with mocks), then package all course artifacts (CI, demo, report, AI decision log, and Copilot instructions). The recommended architecture is layered component-based (data, state, presentation) with a real weather API during local development and MSW-powered mocked responses in tests and CI to eliminate flakiness.

**Steps**
1. Phase 1 - Foundation and Architecture (Day 1)
2. Define a layered component-based architecture and data contracts before UI work.
3. Create weather domain models (current weather, daily forecast, normalized app model) and runtime-safe parsers that tolerate missing/invalid fields.
4. Add API client layer with explicit error types (network, 4xx/5xx, parse error) and response mapping.
5. Decide local storage schema for favorites (city id/name, dedupe key, max list length) and validation rules.
6. Add environment variable strategy for real API key handling in development and document fallback behavior when key is missing.
7. Phase 2 - Core MVP UI (Day 2-3, depends on Phase 1)
8. Implement city search flow (submit city, loading state, success state, empty state, failure state).
9. Build current conditions view and 3-day forecast view from normalized weather model.
10. Implement favorites feature (add/remove/select favorite city, persisted in localStorage with defensive parsing).
11. Add graceful failure UX: invalid city, malformed payload, server failure, and retry path.
12. Add accessibility and UX polish (keyboard-submit, clear labels, readable status messages).
13. Phase 3 - Test Scaffold with Mocked Backends (Day 3-4, parallel with late UI polish)
14. Install and configure test stack (Jest + React Testing Library + MSW + jsdom).
15. Build MSW handlers for weather success, missing fields, malformed payload, and server error variants.
16. Write unit tests for parsing utility (happy path, missing optional fields, missing required fields, type mismatch, unexpected nesting).
17. Write integration tests for user flows with mocked responses: search success, forecast render, favorites persistence, and graceful failure states.
18. Ensure tests never call external APIs in CI.
19. Phase 4 - CI and Quality Gates (Day 5, depends on Phases 2-3)
20. Create GitHub Actions workflow running install, lint, type-check/build, and test on pull request and main branch.
21. Enforce deterministic CI test behavior with mock-only test runtime and stable timezone/date assumptions.
22. Add coverage reporting and set a practical floor for parser + critical flows.
23. Phase 5 - AI-Assisted Engineering Artifacts (Day 6, parallel with bug fixes)
24. Maintain agent_log throughout development capturing prompt, model used (Claude Sonnet or Gemini Pro), suggestion outcome (accepted/rejected/edited), and rationale.
25. Create reusable .github/copilot-instructions.md with high-value patterns discovered (prompt templates, parser-first workflow, test-first mock strategy, failure-mode checklist).
26. Draft one-page report comparing model effectiveness by task type (UI scaffolding, parsing robustness, test generation, refactors), with concrete examples of accepted/rejected suggestions.
27. Phase 6 - Demo and Submission Packaging (Day 7, depends on prior phases)
28. Record short demo showing: city search, 3-day forecast, favorites, and failure handling from bad responses.
29. Verify repository includes all required artifacts and clean README instructions for setup, env keys, running tests, and CI expectations.
30. Prepare final submission bundle with repo link and artifact checklist.

**Relevant files**
- d:/_projects/weather dashboard/src/main.tsx - Replace bootstrap-only content with app shell composition.
- d:/_projects/weather dashboard/src/App.tsx - Main weather dashboard container and state orchestration.
- d:/_projects/weather dashboard/src/features/weather/api/weatherClient.ts - API calls and domain error mapping.
- d:/_projects/weather dashboard/src/features/weather/parsing/parseWeatherResponse.ts - Runtime-safe parser/normalizer.
- d:/_projects/weather dashboard/src/features/weather/types.ts - Domain and transport types.
- d:/_projects/weather dashboard/src/features/weather/components/CitySearch.tsx - City lookup form and validation.
- d:/_projects/weather dashboard/src/features/weather/components/CurrentWeatherCard.tsx - Current conditions UI.
- d:/_projects/weather dashboard/src/features/weather/components/Forecast3Day.tsx - 3-day forecast UI.
- d:/_projects/weather dashboard/src/features/favorites/favoritesStorage.ts - localStorage read/write with guards.
- d:/_projects/weather dashboard/src/features/favorites/FavoritesList.tsx - Favorite city interaction UI.
- d:/_projects/weather dashboard/src/test/msw/handlers.ts - Mock API response scenarios.
- d:/_projects/weather dashboard/src/test/msw/server.ts - MSW server lifecycle for tests.
- d:/_projects/weather dashboard/src/features/weather/parsing/parseWeatherResponse.test.ts - Unit parser coverage.
- d:/_projects/weather dashboard/src/features/weather/WeatherDashboard.integration.test.tsx - Integration flows with mocked API.
- d:/_projects/weather dashboard/vitest.config.ts - Test configuration and setup.
- d:/_projects/weather dashboard/src/test/setupTests.ts - Global test hooks and MSW setup.
- d:/_projects/weather dashboard/.github/workflows/ci.yml - Lint/build/test workflow.
- d:/_projects/weather dashboard/.github/copilot-instructions.md - Reusable AI-assisted development instructions.
- d:/_projects/weather dashboard/agent_log.md - Prompt/suggestion decision log.
- d:/_projects/weather dashboard/REPORT.md - One-page model comparison report.
- d:/_projects/weather dashboard/README.md - Setup, scripts, architecture, demo and artifact links.

**Verification**
1. Run lint and type-safe build locally; fix all blocking issues before CI push.
2. Run full test suite with mocks only; verify parser unit tests include happy path, missing fields, and server-error/malformed responses.
3. Run integration tests proving UI renders expected weather/forecast from mocked payloads and shows graceful error state for bad responses.
4. Execute CI workflow on a branch/PR and confirm green checks for lint, build, and tests.
5. Manually run app in dev mode using real API key and validate end-to-end city search + favorites behavior.
6. Record demo validating both success and failure scenarios and ensure artifacts are committed.

**Decisions**
- Chosen strategy: real API in development, mocked API for tests/CI.
- Timeline: 7-day plan.
- Included scope: MVP city search, current weather, 3-day forecast, favorites, parser robustness, tests, CI, demo, report, copilot instructions, agent log.
- Excluded scope: authentication, multi-language localization, complex charts/maps, backend service deployment.

**Further Considerations**
1. API provider selection recommendation: Open-Meteo (no key) for simplicity, or OpenWeather (key required) if coursework expects key-handling demonstration.
2. Coverage target recommendation: enforce threshold on parsing and integration-critical files first rather than strict global threshold early.
3. Copilot model comparison recommendation: alternate model by task batch (UI, parsing, tests) to produce cleaner evidence in REPORT and agent_log.
