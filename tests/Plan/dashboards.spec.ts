import { test, expect } from '../../Fixtures/Plan/plan.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

test.describe('Plan — Dashboards', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Dashboards Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Dashboards Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Dashboards page and verify URL', async ({ dashboardsPage, page }) => {
    await test.step('Navigate to Dashboards page', async () => {
      await dashboardsPage.navigateToDashboards();
    });

    await test.step('Verify URL contains /dashboards', async () => {
      await expect(page).toHaveURL(/.*\/dashboards/);
    });
  });

  test('TC002: Should display correct page heading on Dashboards', async ({ dashboardsPage }) => {
    await test.step('Navigate to Dashboards page', async () => {
      await dashboardsPage.navigateToDashboards();
    });

    await test.step('Verify page heading is "Dashboards"', async () => {
      await dashboardsPage.verifyPageHeading();
    });
  });

  test('TC003: Should display correct subtitle on Dashboards page', async ({ dashboardsPage }) => {
    await test.step('Navigate to Dashboards page', async () => {
      await dashboardsPage.navigateToDashboards();
    });

    await test.step('Verify subtitle contains "Five lenses on the same programme"', async () => {
      await dashboardsPage.verifyPageSubtitle();
    });
  });

  test('TC004: Should display Strategic, EVM and Project dashboard cards', async ({ dashboardsPage }) => {
    await test.step('Navigate to Dashboards page', async () => {
      await dashboardsPage.navigateToDashboards();
    });

    await test.step('Verify all three dashboard view cards are visible', async () => {
      await dashboardsPage.verifyDashboardCardsVisible();
    });
  });

  test('TC005: Should verify heading from test data', async ({ dashboardsPage }) => {
    await test.step('Navigate to Dashboards page', async () => {
      await dashboardsPage.navigateToDashboards();
    });

    await test.step('Verify heading matches expected value from test data', async () => {
      const { expectedHeading } = getEnvData(planData.dashboards);
      await dashboardsPage.verifyElementVisible(dashboardsPage.pageHeading);
      await dashboardsPage.verifyText(dashboardsPage.pageHeading, expectedHeading);
    });
  });

  test('TC006: Should verify all Dashboards page elements are present', async ({ dashboardsPage }) => {
    await test.step('Navigate to Dashboards page', async () => {
      await dashboardsPage.navigateToDashboards();
    });

    await test.step('Verify all page elements: heading, subtitle, and dashboard cards', async () => {
      await dashboardsPage.verifyAllPageElements();
    });
  });
});
