import { test, expect } from '../../Fixtures/Control/control.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import controlData from '../../Test-data/Control/control.data.json';

test.describe('Control — Analytics', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Analytics Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Analytics Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Analytics page and verify URL', async ({ analyticsPage, page }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify URL contains /analytics', async () => {
      await expect(page).toHaveURL(/.*\/analytics/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ analyticsPage }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify page heading is "Analytics Assistant"', async () => {
      await analyticsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Ask natural language questions about your projects"', async () => {
      await analyticsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the chat input field', async ({ analyticsPage }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify chat input with placeholder "Ask me about your projects..." is visible', async () => {
      await analyticsPage.verifyChatInputVisible();
    });
  });

  test('TC004: Should display the Send button', async ({ analyticsPage }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify Send button is visible', async () => {
      await analyticsPage.verifySendButtonVisible();
    });
  });

  test('TC005: Should display all five suggested query buttons', async ({ analyticsPage }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify all five suggested query buttons are visible', async () => {
      await analyticsPage.verifySuggestedQueriesVisible();
    });
  });

  test('TC006: Should verify suggested queries from test data are all visible', async ({ analyticsPage }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify each suggested query from test data has a visible button', async () => {
      const { suggestedQueries } = getEnvData(controlData.analytics);
      for (const query of suggestedQueries) {
        await analyticsPage.verifyElementVisible(
          analyticsPage.page.locator(`button:has-text("${query}")`).first(),
        );
      }
    });
  });

  test('TC007: Should verify all Analytics page elements are present', async ({ analyticsPage }) => {
    await test.step('Navigate to Analytics page', async () => {
      await analyticsPage.navigateToAnalytics();
    });

    await test.step('Verify all page elements: heading, subtitle, chat input, send button and suggested queries', async () => {
      await analyticsPage.verifyAllPageElements();
    });
  });
});
