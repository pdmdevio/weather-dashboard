# Weather Dashboard

React + TypeScript weather dashboard project scaffold.

## AI Workflow

This repository includes a custom feature-implementation workflow for GitHub Copilot.

### What is configured

- Custom agent: `.github/agents/code-implementor.agent.md`
- Custom agent: `.github/agents/code-reviewer.agent.md`
- Custom agent: `.github/agents/test-implementor.agent.md`
- Routing instruction: `.github/instructions/feature-request-routing.instructions.md`
- Slash prompt: `.github/prompts/implement-feature.prompt.md`

### How to use

1. Open Copilot Chat in this workspace.
2. Use the prompt `/implement-feature`.
3. Fill in:
	- `feature_request`
	- `acceptance_criteria`
	- `constraints`
4. Submit and let the workflow run implementation, review, then test implementation.

### Three-phase lifecycle

1. `code-implementor` implements the feature end-to-end.
2. `code-reviewer` performs comprehensive review focused on architecture, separation of concerns, security, and high-impact best-practice issues.
3. If blocking issues exist, work is handed back to `code-implementor`.
4. If only minor notes exist, you choose whether to fix them or skip and finish.
5. `test-implementor` writes/updates tests only after implementation and review phases complete.

Policy:
- No tests are written during implementation phase.
- No tests are written during review phase.

### Expected delivery from the workflow

- Scope and assumptions
- Acceptance criteria
- Implementation summary
- Review verdict and findings
- Test implementation summary
- Files changed
- Validation results (lint/build/tests)
- Follow-up actions

## Local Development

Install dependencies:

```bash
npm install
```

Run dev server:

```bash
npm run dev
```

Build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```