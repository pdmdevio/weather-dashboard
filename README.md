# Weather Dashboard

React + TypeScript weather dashboard project scaffold.

## Tech Stack

- React 19
- TypeScript 5
- TanStack Query (react-query)
- Zustand (state management)
- date-fns (date utilities)
- MSW (Mock Service Worker for API mocking)
- Jest + Testing Library (unit/integration tests)
- Vite (build tool)
- ESLint (linting)

### Styling

- Simple CSS Modules (no CSS-in-JS, no frameworks)

## Architecture Approach

For this small-scale weather dashboard, use a layered component-based architecture rather than a complex feature-based split.

Layer responsibilities:
- Data layer: API client + runtime-safe parsing + TanStack Query hooks
- State layer: global UI/app state in Zustand (favorites, selected city, UI toggles)
- Presentation layer: React components styled with CSS Modules

Separation-of-concerns rules:
- Keep network and parsing logic out of UI components.
- Keep cross-page/shared UI state in Zustand; keep local component state local.
- Keep presentational components focused on rendering and interactions.
- Use adapters/selectors to map query/store data into view-friendly props.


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

### Weather API Configuration

US-02 uses a provider-agnostic API URL template so provider choice can be decided later.
If no template is configured, the app falls back to a free public endpoint for development convenience.

1. Copy `.env.example` to `.env`.
2. Set `VITE_WEATHER_API_URL_TEMPLATE` using placeholders: `{city}`, `{days}`, `{apiKey}`.
3. Set `VITE_WEATHER_API_KEY` only if your template includes `{apiKey}`.

Example template with key:

```bash
VITE_WEATHER_API_URL_TEMPLATE=https://api.example.com/weather?city={city}&days={days}&key={apiKey}
VITE_WEATHER_API_KEY=your_key_here
```

Example template without key:

```bash
VITE_WEATHER_API_URL_TEMPLATE=https://api.example.com/weather?city={city}&days={days}
```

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

Test:

```bash
npm run test
```

## CI Quality Gates

Workflow file: `.github/workflows/ci.yml`

Trigger rules:
- Runs on all pull requests.
- Runs on pushes to `main`.

Checks executed in order:
1. `npm ci`
2. `npm run lint`
3. `npm run build`
4. `npm run test -- --ci`

Notes:
- Tests are mock-driven (MSW) and deterministic.
- Any failed step blocks CI and surfaces actionable logs per step.