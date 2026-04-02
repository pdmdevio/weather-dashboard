# US-08: CI Pipeline and Quality Gates

## Story Type
Delivery infrastructure story

## User Story
As a team member, I want automated lint/build/test checks in CI so every change is validated before merge.

## Business Value
- Establishes minimum quality bar.
- Catches regressions early.

## Acceptance Criteria
1. CI workflow runs on pull requests and main branch.
2. Workflow includes install, lint, build/type-check, and tests.
3. CI test environment is mock-driven and does not hit real weather APIs.
4. CI status is visible and documented in project docs.
5. Failure output is actionable for developers.

## Dependencies
- US-07

## Out of Scope
- Multi-environment deployment.
- Preview environments.

## Technical Notes
- Keep CI workflow simple and deterministic for coursework scope.
- Add caching only if it does not reduce reliability.

## Definition of Done
- CI passes on baseline branch.
- A deliberate failing change is caught by pipeline.
- Workflow documented.
