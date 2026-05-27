# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies
npm install

# Generate / refresh the Excel test tracker
npm run excel:sync

# Update Pass/Fail status for a test case
npm run excel:status -- --spec users --tc TC001 --status Pass
npm run excel:status -- --spec users --tc TC001,TC002 --status Fail
npm run excel:status -- --spec users --all --status Pass   # mark all in spec

# Run all tests (headless, chromium, sequential)
npm test

# Run in headed mode
npm run test:headed

# Run with Playwright UI explorer
npm run test:ui

# Run in debug mode (Playwright Inspector)
npm run test:debug

# Run a single spec file
npx playwright test tests/Admin/users.spec.ts

# Run tests matching a title pattern
npx playwright test -g "TC001"

# Run against staging or production
npm run test:staging
npm run test:production

# Open the last HTML report
npm run test:report

# Lint and format
npm run lint
npm run format

# Generate selectors interactively
npm run codegen
```

## Architecture

### Fixture Chaining (core pattern)

Fixtures are chained so every test automatically has `loginPage`, `sideNavPage`, and the relevant page object — without re-declaring them:

```
@playwright/test base
  └── Fixtures/Login/login.fixture.ts          → loginPage
        └── Fixtures/Navigation/side-nav.fixture.ts  → + sideNavPage
              ├── Fixtures/Admin/<page>.fixture.ts    → + <page>Page
              ├── Fixtures/Plan/<page>.fixture.ts
              ├── Fixtures/Control/<page>.fixture.ts
              └── Fixtures/Execute/<page>.fixture.ts
```

**Each page has its own fixture file** (e.g., `Fixtures/Admin/users.fixture.ts` → provides `usersPage`). It chains from `sideNavTest` using `.extend<{ usersPage: UsersPage }>({...})`.

**Combined module fixtures** (`admin.fixture.ts`, `plan.fixture.ts`, etc.) use `mergeTests()` to aggregate all page fixtures in that module — these exist for backward compatibility so tests that need multiple pages can import one file.

**Choosing what to import in a test:**
- Single page needed → import from the individual fixture (`Fixtures/Admin/users.fixture.ts`)
- Multiple pages needed → import from the combined fixture (`Fixtures/Admin/admin.fixture.ts`)

### Page Object Model

All pages extend `Pages/base.page.ts` which provides shared interaction methods (`click`, `fill`, `getText`, `waitForElement`, `verifyElementVisible`, etc.).

Pages are organized by module under `Pages/`:
- `Pages/Login/` — login page
- `Pages/Navigation/` — sidebar navigation
- `Pages/Admin/` — 15 admin pages
- `Pages/Plan/` — dashboard, portfolios, projects, EPS, dashboards
- `Pages/Control/` — reports, OBS, analytics
- `Pages/Execute/` — resources, calendars

### Environment & Test Data

The environment is selected via the `ENVIRONMENT` env var (`local` | `staging` | `production`), which loads `env/.env.{environment}`. `playwright.config.ts` reads this on startup.

Test data lives in `Test-data/` as JSON with a top-level key per environment:
```json
{ "validCredentials": { "local": {...}, "staging": {...}, "production": {...} } }
```

Use `getEnvData()` from `Helpers/Environment/env.data.utility.ts` to pick the correct slice:
```typescript
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

const { username, password } = getEnvData(loginData.validCredentials);
```

### Test Structure Convention

```typescript
import { test, expect } from '../../Fixtures/Admin/users.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('Module — Page', () => {
  test.beforeEach(async ({ loginPage }) => {
    Logger.testStart('Test name');
    await loginPage.navigateToLoginPage();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
  });

  test.afterEach(async () => {
    Logger.testEnd('Test name', 'COMPLETED');
  });

  test('TC###: Should ...', async ({ usersPage }) => {
    await test.step('Step description', async () => {
      await usersPage.someMethod();
    });
  });
});
```

Test IDs follow `TC###` numbering. Each action is wrapped in `test.step()` for detailed HTML reporting.

### Path Aliases (tsconfig)

```
@pages/*     → Pages/*
@fixtures/*  → Fixtures/*
@helpers/*   → Helpers/*
@data/*      → Test-data/*
@tests/*     → tests/*
```

### Reporters

Three reporters run on every test run: HTML, JSON (`test-results/results.json`), and JUnit (`test-results/junit.xml`). Traces are captured on first retry; screenshots on failure.

### Key Helpers

| Helper | Location | Purpose |
|---|---|---|
| `Logger` | `Helpers/logger.ts` | `info`, `error`, `warn`, `step`, `testStart`, `testEnd` |
| `getEnvData` | `Helpers/Environment/env.data.utility.ts` | Pick env-specific slice of test data JSON |
| `AssertionHelper` | `Helpers/assertions/assertion.helper.ts` | Common assertion wrappers |
| `APIHelper` | `Helpers/api/api.request.helper.ts` | Playwright request-based API calls |

### Excel Test Tracker

`Test-Tracker/test-tracker.xlsx` is a living cross-reference of every test case. Run `npm run excel:sync` to create or refresh it.

**Columns:**

| Column | Description |
|---|---|
| Module | Folder name (Admin, Plan, Control …) |
| Spec File | Relative path from `tests/` (e.g. `Admin/users.spec.ts`) |
| Test Suite | `test.describe(...)` label |
| TC ID | e.g. `TC001`, `TC-U-ACT-005` |
| Test Name | Test title (without the TC ID prefix) |
| In Manual | `YES` / `NO` — whether the test has a manual counterpart |
| In Automation | `YES` / `NO` — whether a spec test exists |
| Status | `Pass` / `Fail` / `Pending` |
| Last Updated | Timestamp set automatically when status changes |

**Workflow:**
1. `npm run excel:sync` — scans all spec files and creates/updates the Excel. Preserves existing Status and Last Updated.
2. `npm run excel:status -- --spec <name> --tc <TC001> --status <Pass|Fail|Pending>` — updates a row's status and stamps the current timestamp.
3. To record manual-only test cases: add rows directly to the Excel with `In Automation = NO`, `In Manual = YES`. The next `excel:sync` will preserve them.

**Row colour coding:**
- Green — Pass
- Red — Fail
- Yellow — manual test with no automation (`In Automation = NO`)
- White — Pending
