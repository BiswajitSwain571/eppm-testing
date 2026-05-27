# Playwright TypeScript Automation Framework - Developer Guide

## Overview

This is a comprehensive test automation framework built with Playwright and TypeScript, following the Page Object Model (POM) pattern. It's designed for scalability, maintainability, and ease of use.

## Project Structure Deep Dive

### `/src` - Source Code

#### `/src/pages` - Page Object Model Classes
Contains page classes representing different UI pages/screens.

**BasePage.ts**
- Base class all pages extend from
- Common methods: click, fill, getText, waitForElement, etc.
- Shared element interactions

**LoginPage.ts**
- Page object for login screen
- Locators: usernameInput, passwordInput, loginButton
- Methods: login(), verifyLoginPageLoaded(), getErrorMessage()

**DashboardPage.ts**
- Page object for dashboard
- Locators: mainContent, userProfile, navigationMenu
- Methods: navigateToDashboard(), logout(), navigateToMenuItem()

**FormPage.ts**
- Page object for form screens
- Locators for form inputs
- Methods: fillForm(), submitForm(), getErrorMessages()

#### `/src/tests` - Test Specifications
Test files organized by feature/module.

**Naming Convention**: `feature.spec.ts`
- `login.spec.ts` - Login feature tests
- `dashboard.spec.ts` - Dashboard feature tests
- `form.spec.ts` - Form feature tests

**Test Structure**:
```typescript
test.describe('Feature Name', () => {
  test.beforeEach(async () => {
    // Setup
  });

  test('TC###: Should description', async ({ page, fixture }) => {
    // Test steps with Logger.step()
    // Assertions
  });
});
```

#### `/src/testData` - Test Data Files
JSON files containing test data organized by feature.

- `loginData.json` - Users, credentials, error scenarios
- `projectData.json` - Projects, tasks, sample data
- `formData.json` - Form inputs, validation tests

**Structure**:
```json
{
  "validData": [...],
  "invalidData": [...],
  "edgeCases": [...]
}
```

#### `/src/utils` - Utility Functions
Reusable helper functions and utilities.

**Logger.ts**
- `info()` - Information messages
- `error()` - Error messages with stack traces
- `step()` - Test step logging
- `testStart()` / `testEnd()` - Test lifecycle

**HelperUtils.ts**
- `wait()` - Wait for milliseconds
- `generateRandomString()` - Generate random data
- `retry()` - Retry logic for flaky operations
- `formatDate()` - Date formatting

**TestDataLoader.ts**
- Load JSON test data files
- `loadData()` - Generic load
- `getDataByKey()` - Get specific data section

**APIHelper.ts**
- API request helper
- Methods: get(), post(), put(), delete()
- Built on Playwright's page.request

**AssertionHelper.ts**
- Common assertions
- `assertElementVisible()`, `assertPageURL()`, etc.
- Consistent error reporting

#### `/src/config` - Configuration
Application configuration management.

**config.ts**
- `config` - Base URL, API URL, environment, timeouts
- `loggerConfig` - Logging settings
- `retryConfig` - Retry settings

All values sourced from environment variables with defaults.

#### `/src/fixtures` - Test Fixtures
Custom Playwright fixtures for test setup/teardown.

**fixtures.ts**
- `loginPage` - LoginPage instance
- `dashboardPage` - DashboardPage instance
- `authenticatedPage` - Pre-authenticated user fixture
  - Auto-login before test
  - Auto-logout after test

### `/config` - Environment Configuration Files
YAML files for different environments.

**local.yml**
- Local development settings
- Headless: false (headed mode)
- 1 worker (sequential)
- Debug logging enabled

**staging.yml**
- Staging environment
- Headless: true
- 4 workers (parallel)
- Test credentials from env vars

**production.yml**
- Production environment
- Minimal logging
- 2 workers
- Secure credentials required

### Root Level Files

**playwright.config.ts**
- Main Playwright configuration
- Browser selection (chromium, firefox, webkit)
- Timeout, retries settings
- Reporter configuration
- Web server startup

**tsconfig.json**
- TypeScript compiler options
- Path aliases for imports
- Strict mode enabled
- Target: ES2020

**package.json**
- Dependencies and dev dependencies
- Scripts for running tests
- Project metadata

**.env & .env.example**
- Environment variables
- Base URLs, credentials, timeouts
- `.env` - Local (not committed)
- `.env.example` - Template (committed)

**.gitignore**
- Excludes: node_modules, test-results, .env
- Excludes IDE files, OS files

## Coding Conventions

### Page Objects

```typescript
export class MyPage extends BasePage {
  // Declare locators
  readonly elementName: Locator;

  constructor(page: Page) {
    super(page);
    // Initialize locators
    this.elementName = page.locator('selector');
  }

  // Page-specific actions
  async doSomething(): Promise<void> {
    await this.click(this.elementName);
  }
}
```

### Tests

```typescript
test('TC###: Should describe the test', async ({ fixture }) => {
  Logger.step('Description of step 1');
  // Action

  Logger.step('Description of step 2');
  // Assertion

  Logger.step('Description of step 3');
  // Verification
});
```

### Test Data

```typescript
const data = TestDataLoader.getLoginData();
const credentials = data.validCredentials;
```

### Utilities

```typescript
import { Logger, HelperUtils, AssertionHelper } from '@utils';

Logger.step('Message');
await HelperUtils.wait(1000);
await AssertionHelper.assertElementVisible(locator);
```

## Running Tests

### Basic Commands

```bash
# All tests
npm test

# Headed mode
npm run test:headed

# Debug mode
npm run test:debug

# UI mode
npm run test:ui

# Specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# View report
npm run test:report
```

### With Filters

```bash
# Run specific test file
npx playwright test src/tests/login.spec.ts

# Run specific test
npx playwright test -g "TC001"

# Run specific tag
npx playwright test @smoke
```

### CI/CD

```bash
# GitHub Actions workflow configured in .github/workflows/playwright.yml
# Runs on push and pull requests
# Tests on Node 18 and 20
# Tests on Chrome, Firefox, WebKit
```

## Best Practices

### 1. Page Objects
- Keep locators in page objects, not in tests
- Use meaningful locator names
- Extend BasePage for shared methods
- Group related elements and actions

### 2. Test Data
- Use JSON files for test data
- Separate valid and invalid test cases
- Use TestDataLoader to load data
- Never hardcode test data in tests

### 3. Logging
- Use Logger.step() for each test action
- Use Logger.debug() for diagnostic info
- Use Logger.error() for error handling
- Provide meaningful messages

### 4. Assertions
- Use AssertionHelper for consistency
- Include meaningful assertion messages
- Verify one thing per assertion where possible
- Use proper Playwright assertions

### 5. Waits
- Use waitForElement() instead of static waits
- Set appropriate timeouts
- Avoid using Thread.sleep() or static waits
- Use Playwright's built-in waiters

### 6. Error Handling
- Use try-catch for API calls
- Log errors with context
- Provide helpful error messages
- Clean up in afterEach hooks

### 7. Test Independence
- Tests should be independent
- Don't rely on test execution order
- Use fixtures for common setup
- Clean up after each test

### 8. Naming Conventions
- Test IDs: TC### (e.g., TC001, TC045)
- Page classes: FeaturePage (e.g., LoginPage)
- Locators: descriptiveName (e.g., submitButton)
- Test files: feature.spec.ts (e.g., login.spec.ts)

## Advanced Features

### Custom Fixtures

Use fixtures for complex setup:

```typescript
export const test = base.extend<{
  customFixture: MyFixture;
}>({
  customFixture: async ({ page }, use) => {
    const fixture = new MyFixture(page);
    await fixture.setup();
    await use(fixture);
    await fixture.teardown();
  },
});
```

### Parallel Execution

Configure workers in playwright.config.ts:

```typescript
workers: process.env.CI ? 1 : undefined,
```

### Retry Logic

Tests can be retried on failure:

```typescript
test.describe('Flaky tests', () => {
  test.describe.configure({ retries: 2 });
  // Tests in this group will retry
});
```

### Screenshots and Videos

Captured on failure:

```typescript
use: {
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

## Troubleshooting

### Test Fails Intermittently
- Use `HelperUtils.retry()` for flaky operations
- Increase timeouts if needed
- Check for async operations not awaited

### Selectors Not Found
- Use browser dev tools or Playwright Inspector
- Use `npx playwright codegen` to generate selectors
- Verify selectors in heading/debug mode

### Tests Pass Locally but Fail in CI
- Check environment variables in CI
- Verify base URLs are correct
- Check for timing issues (use proper waits)
- Review CI logs for errors

### Performance Issues
- Reduce workers count
- Profile slow tests with `--reporter=list`
- Check for inefficient selectors
- Verify test data loading

## Resources

- [Playwright Docs](https://playwright.dev)
- [Playwright API](https://playwright.dev/docs/api/class-page)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)

## Contributing

1. Create feature branch
2. Follow coding conventions
3. Add tests for new features
4. Update documentation
5. Submit pull request

## Support

For issues or questions:
1. Check existing documentation
2. Review similar tests
3. Consult Playwright docs
4. Create issue in repository
