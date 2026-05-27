# Playwright TypeScript Automation Framework

A comprehensive test automation framework built with Playwright and TypeScript following the Page Object Model (POM) pattern.

## 📋 Project Structure

```
playwright-ts/
├── src/
│   ├── pages/              # Page Object Model classes
│   │   ├── BasePage.ts     # Base class for all pages
│   │   ├── LoginPage.ts    # Login page object
│   │   └── DashboardPage.ts # Dashboard page object
│   ├── tests/              # Test specifications
│   │   ├── login.spec.ts   # Login tests
│   │   └── dashboard.spec.ts # Dashboard tests
│   ├── testData/           # Test data files
│   │   ├── loginData.json  # Login test data
│   │   └── projectData.json # Project test data
│   ├── utils/              # Utility functions
│   │   ├── Logger.ts       # Logging utility
│   │   ├── HelperUtils.ts  # Helper functions
│   │   ├── TestDataLoader.ts # Load test data
│   │   ├── APIHelper.ts    # API interactions
│   │   └── AssertionHelper.ts # Common assertions
│   ├── config/             # Configuration files
│   │   └── config.ts       # Application config
│   └── fixtures/           # Test fixtures
│       └── fixtures.ts     # Custom Playwright fixtures
├── config/                 # Environment configuration YAMLs
│   ├── local.yml           # Local environment config
│   ├── staging.yml         # Staging environment config
│   └── production.yml      # Production environment config
├── playwright.config.ts    # Playwright configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # NPM dependencies and scripts
├── .env                    # Environment variables (local)
├── .env.example            # Environment variables template
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14+)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwright-ts
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your local configuration.

## 🔧 Configuration

### Environment Variables

Create a `.env` file based on `.env.example`:

```env
BASE_URL=http://localhost:3000
API_URL=http://localhost:3001
ENVIRONMENT=local
HEADLESS=false
```

### Environment Configuration Files

- `config/local.yml` - Local development settings
- `config/staging.yml` - Staging environment settings
- `config/production.yml` - Production environment settings

## 📝 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests for specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### View test report
```bash
npm run test:report
```

## 📁 Test Data

Test data is organized in JSON files under `src/testData/`:

- `loginData.json` - Login credentials and test users
- `projectData.json` - Project and task test data

Load test data using the `TestDataLoader` utility:

```typescript
import { TestDataLoader } from '@utils/TestDataLoader';

const loginData = TestDataLoader.getLoginData();
const validCreds = loginData.validCredentials;
```

## 🔌 Page Object Model

All pages extend from `BasePage` which provides common methods:

```typescript
import { LoginPage } from '@pages/LoginPage';

const loginPage = new LoginPage(page);
await loginPage.navigateToLoginPage();
await loginPage.login(username, password);
```

## 🧪 Writing Tests

Tests use custom fixtures for setup/teardown:

```typescript
import { test, expect } from '../fixtures/fixtures';
import { Logger } from '../utils/Logger';

test('TC001: Example test', async ({ loginPage, dashboardPage }) => {
  Logger.step('Step 1: Navigate to login');
  await loginPage.navigateToLoginPage();
  
  Logger.step('Step 2: Perform login');
  await loginPage.login('user@example.com', 'password');
  
  Logger.step('Step 3: Verify dashboard');
  await dashboardPage.verifyDashboardLoaded();
});
```

### Available Fixtures

- `loginPage` - Login page object instance
- `dashboardPage` - Dashboard page object instance
- `authenticatedPage` - Pre-authenticated user (auto login/logout)

## 🛠️ Utilities

### Logger
```typescript
import { Logger } from '@utils/Logger';

Logger.info('Information message');
Logger.error('Error message');
Logger.step('Test step');
```

### HelperUtils
```typescript
import { HelperUtils } from '@utils/HelperUtils';

await HelperUtils.wait(1000);
const randomEmail = HelperUtils.generateRandomEmail();
await HelperUtils.retry(() => someFn(), 3, 1000);
```

### AssertionHelper
```typescript
import { AssertionHelper } from '@utils/AssertionHelper';

await AssertionHelper.assertElementVisible(loginPage.loginButton);
await AssertionHelper.assertPageURL(page, 'http://localhost:3000/login');
```

### APIHelper
```typescript
import { APIHelper } from '@utils/APIHelper';

const apiHelper = new APIHelper(page);
const response = await apiHelper.get('/api/users');
const created = await apiHelper.post('/api/users', { name: 'Test' });
```

## 📊 Reports

Test results are generated in `test-results/` directory:

- HTML report: `index.html`
- JSON report: `results.json`
- JUnit report: `junit.xml`

View the HTML report:
```bash
npm run test:report
```

## 🎯 Best Practices

1. **Page Object Model**: Keep page-specific locators and methods in page objects
2. **Test Data**: Use `testData/` for test data, not hardcoded values
3. **Logging**: Use `Logger` for meaningful log messages
4. **Assertions**: Use `AssertionHelper` for consistent assertions
5. **Fixtures**: Use custom fixtures for common setup/teardown
6. **Retries**: Use `HelperUtils.retry()` for flaky operations

## 🐛 Debugging

### Run in debug mode
```bash
npm run test:debug
```

### Enable debug logging
```bash
DEBUG=true npm test
```

### Generate test recordings
Enable `enableVideos` in `.env` or `playwright.config.ts`

### Codegen
Generate test code interactively:
```bash
npm run codegen <url>
```

## 📦 Dependencies

- `@playwright/test` - Testing framework
- `typescript` - TypeScript compiler
- `dotenv` - Environment variable management

## 🔐 Security

- Never commit `.env` file with sensitive credentials
- Use environment variables for sensitive data
- Use CI/CD secure variables for production credentials
- Keep credentials in separate files not in version control

## 📄 License

MIT

## 👥 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📧 Support

For issues and questions, please create an issue in the repository.
