# AGENTS

This workspace uses a custom feature-implementation agent workflow.

## Available Custom Agent

### code-implementor
Path: `.github/agents/code-implementor.agent.md`

Use for:
- Feature request implementation
- React + TypeScript refactors
- End-to-end MVP slice delivery
- UI/data behavior changes before test phase

Core behavior:
- Implements full vertical slices
- Applies React + TypeScript best practices
- Uses a layered component-based architecture with clear separation of data, state, and presentation concerns
- Verifies with lint and build/type-check in implementation phase
- Does not write tests; hands off testing to `test-implementor`

### code-reviewer
Path: `.github/agents/code-reviewer.agent.md`

Use for:
- Reviewing completed feature implementations
- Detecting architecture and separation-of-concerns issues
- Catching security and reliability risks
- Approving changes or requesting rework

Core behavior:
- Performs high-signal review only (no minor nit blocks)
- Returns APPROVED, APPROVED_WITH_MINOR_NOTES, or CHANGES_REQUIRED
- Verifies boundary discipline across data layer, state layer, and presentation layer
- Hands blocking issues back to `code-implementor`
- For minor notes only, asks user whether to fix or skip
- Does not write tests; gates transition to `test-implementor`

### test-implementor
Path: `.github/agents/test-implementor.agent.md`

Use for:
- Implementing and updating tests after implementation and review are complete
- Building deterministic unit and integration coverage
- Applying mock-driven test strategy for CI stability

Core behavior:
- Starts only after implementation and review phases complete
- Adds or updates tests with deterministic mocks
- Runs lint/build/tests and reports validation results

## Routing Instruction

Path: `.github/instructions/feature-request-routing.instructions.md`

Purpose:
- Routes feature implementation asks through `code-implementor`, `code-reviewer`, then `test-implementor`
- Enforces acceptance criteria structure
- Standardizes final output sections and review verdict reporting

## Prompt Entry Point

Path: `.github/prompts/implement-feature.prompt.md`

Usage:
- Run `/implement-feature` in Copilot Chat
- Provide:
  - `feature_request`
  - `acceptance_criteria`
  - `constraints`

## Team Convention

For implementation requests, prefer the prompt-based flow:
1. `/implement-feature`
2. Fill template fields
3. Let `code-implementor` implement
4. Let `code-reviewer` approve or request changes
5. If only minor notes remain, choose whether to fix or skip
6. Let `test-implementor` write and validate tests
7. Validate final results and commit
