---
description: "Use when: user asks for a feature request implementation, MVP slice delivery, React+TypeScript refactor, or end-to-end UI/data behavior changes. Keywords: feature request, implement, add feature, React, TypeScript, acceptance criteria, tests, CI."
---

# Feature Request Routing

When the user asks to implement a feature, use a three-phase agent flow:
1. `code-implementor` implements
2. `code-reviewer` reviews
3. `test-implementor` creates tests after implementation and review complete

Constraint:
- No tests are written during implementation phase.
- No tests are written during review phase.

## Routing Rule
1. Interpret the request and extract functional scope and constraints.
2. Invoke `runSubagent` with `agentName: code-implementor` for implementation tasks.
3. Invoke `runSubagent` with `agentName: code-reviewer` using the implementation output as review context.
4. If reviewer verdict is CHANGES_REQUIRED, hand off findings to `code-implementor` and repeat review.
5. If reviewer verdict is APPROVED_WITH_MINOR_NOTES, ask user whether to fix minor notes or skip and finalize.
6. Invoke `runSubagent` with `agentName: test-implementor` only after implementation and review are complete.
7. Return final status and concise verification summary.

## Acceptance Criteria Format
Before implementation, structure the feature as:

1. User Story: a one-sentence user value statement.
2. Functional Requirements: clear behavior requirements.
3. Non-Functional Requirements: accessibility, performance, resilience, and typing constraints.
4. Test Requirements: unit and integration coverage expectations.
5. Done Criteria: lint/build/tests pass and behavior validated.


## Stack and Styling Guardrails
1. Use TanStack Query for all data fetching/caching.
2. Use Zustand for state management.
3. Use date-fns for date/time handling.
4. Use CSS Modules for styling.
5. Use Jest, @testing-library/react, and MSW for all tests/mocks (test code only in test-implementor phase).

## Architecture Guardrails
1. For this small-scale app, use a layered component-based architecture (not a complex feature-based/micro-frontend split).
2. Keep data concerns in API/parsing/query modules.
3. Keep shared UI/app state concerns in Zustand stores.
4. Keep presentation concerns in React components + CSS Modules.
5. Enforce clear boundaries: avoid network/parsing logic inside presentational components.

## React + TypeScript Guardrails
1. Keep strict TypeScript types throughout.
2. Prefer component composition over large components.
3. Use functional components only (no class components).
4. Implement loading, empty, success, and error states.
5. Use runtime-safe parsing for external API data.
6. Keep tests deterministic with mocked network calls.

## Response Template
When presenting a plan or result for a feature, use this structure:

1. Scope and assumptions
2. Acceptance criteria
3. Implementation summary
4. Review verdict and findings
5. Test implementation summary
6. Files changed
7. Validation results
8. Follow-ups
