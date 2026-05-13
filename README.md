# Swag Labs — Playwright E2E (Screenplay)

End-to-end tests for [Swag Labs](https://www.saucedemo.com/), the public demo store from Sauce Labs. The suite uses [Playwright](https://playwright.dev/) with TypeScript and follows the **Screenplay pattern**: tests read as goals an *actor* achieves by performing *tasks* and observing *questions*, backed by an ability to interact with the browser.

## What is covered

- **Authentication** — successful login with `standard_user`, locked-out user error messaging, logout back to the login screen.
- **Shopping** — cart badge count, cart line items, and a full checkout flow through the order confirmation page.

Demo credentials are documented on the site itself (for example `standard_user` / `secret_sauce`). No secrets are stored in this repository.

## Requirements

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

## Setup

```bash
npm install
npx playwright install chromium
```

## Running tests

| Command | Description |
|--------|-------------|
| `npm test` | Run all tests headless |
| `npm run test:headed` | Run with a visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Open the last HTML report |

The Playwright config sets `baseURL` to `https://www.saucedemo.com` and runs against **Chromium** (desktop Chrome profile). In CI (`CI` environment variable set), `forbidOnly` is enforced, retries are enabled, and parallelism uses a single worker for stability.

## Continuous integration

- **GitHub Actions** — workflow [`.github/workflows/e2e.yml`](.github/workflows/e2e.yml) runs on every push and pull request targeting `main`: `npm ci`, Playwright Chromium with system deps, then `npm test`. Failed runs still upload the HTML report as a workflow artifact (retained seven days).
- **Local parity** — on Linux, macOS, or [Git Bash](https://gitforwindows.org/) / WSL, run `bash scripts/run-e2e-tests.sh` from the repo root to mirror the CI steps.

## Project layout

| Path | Purpose |
|------|---------|
| `src/screenplay/` | Core types: `Actor`, `Task`, `Question`, `Ability` |
| `src/screenplay/abilities/` | `BrowseTheWeb` — wraps Playwright `Page` |
| `src/screenplay/tasks/` | User-facing actions (login, add to cart, checkout, logout) |
| `src/screenplay/questions/` | Assertions and reads (inventory visible, cart badge, errors) |
| `src/site/swag-labs.ts` | Selectors and shared demo constants |
| `tests/` | Spec files and `tests/support/screenplay-test.ts` (fixture that wires an `Actor` per test) |
| `.github/workflows/` | CI workflows |
| `scripts/` | Shell helpers (for example `run-e2e-tests.sh`) |

Specs call `actor.attemptsTo(...)` for interactions and `actor.asks(...)` for checks, which keeps scenarios readable and aligns with the workspace convention of screenplay-style automation.

## License

This project is for learning and demo purposes. [Swag Labs](https://www.saucedemo.com/) is owned and operated by Sauce Labs; use their site only in line with their terms.
