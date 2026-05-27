import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — Integrations', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Integrations Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Integrations Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Integrations page and verify URL', async ({ integrationsPage, page }) => {
    await test.step('Navigate to Integrations page', async () => {
      await integrationsPage.navigateToIntegrations();
    });

    await test.step('Verify URL contains /admin/integrations', async () => {
      await expect(page).toHaveURL(/.*\/admin\/integrations/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ integrationsPage }) => {
    await test.step('Navigate to Integrations page', async () => {
      await integrationsPage.navigateToIntegrations();
    });

    await test.step('Verify page heading is "Government Integrations"', async () => {
      await integrationsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "External systems wired into IC-PMS"', async () => {
      await integrationsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the integrations table with correct column headers', async ({ integrationsPage }) => {
    await test.step('Navigate to Integrations page', async () => {
      await integrationsPage.navigateToIntegrations();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(adminData.integrations);
      for (const header of tableHeaders) {
        await integrationsPage.verifyElementVisible(
          integrationsPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC004: Should display integration rows in the table', async ({ integrationsPage }) => {
    await test.step('Navigate to Integrations page', async () => {
      await integrationsPage.navigateToIntegrations();
    });

    await test.step('Verify at least one integration row is displayed', async () => {
      const rowCount = await integrationsPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC005: Should verify all Integrations page elements are present', async ({ integrationsPage }) => {
    await test.step('Navigate to Integrations page', async () => {
      await integrationsPage.navigateToIntegrations();
    });

    await test.step('Verify all page elements: heading, subtitle and table with headers', async () => {
      await integrationsPage.verifyAllPageElements();
    });
  });
});
