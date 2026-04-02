---
description: "Use when: you want to implement a feature request end-to-end in React + TypeScript using code-implementor, code-reviewer, and test-implementor. Keywords: implement feature, code review, test implementation, MVP slice, React, TypeScript, acceptance criteria, CI."
---

Implement the following feature request using workspace agents `code-implementor`, `code-reviewer`, and `test-implementor`.

## Feature Request
{{feature_request}}

## Acceptance Criteria
{{acceptance_criteria}}

## Constraints
{{constraints}}

## Notes
- Follow React + TypeScript best practices.
- Use functional components only (no class components).
- Use a layered component-based architecture for this small-scale app.
- Keep data-fetching/parsing in TanStack Query + service/parser modules.
- Keep shared UI/app state in Zustand stores.
- Keep presentation concerns in React components styled with CSS Modules.
- Implement complete behavior, not partial scaffolding.
- Include robust error handling and clear loading/success/empty/error states.
- Validate with lint and build/type-check after implementation/rework.
- After implementation, hand off to `code-reviewer`.
- If review returns CHANGES_REQUIRED, loop back to `code-implementor` and re-review.
- If review returns APPROVED_WITH_MINOR_NOTES, ask whether to fix minor notes or skip and finalize.
- Only after implementation and review complete, hand off to `test-implementor` to add/update tests.
- No tests must be written during implementation or review phase.

## Required Output
1. Scope and assumptions
2. Implementation plan
3. Code changes summary
4. Review verdict and findings
5. Test implementation summary
6. Files changed
7. Validation results
8. Follow-up actions
