import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — User Access', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('User Access Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('User Access Test', 'COMPLETED');
  });

  test('TC001: Should navigate to User Access page and verify URL', async ({ userAccessPage, page }) => {
    await test.step('Navigate to User Access page', async () => {
      await userAccessPage.navigateToUserAccess();
    });

    await test.step('Verify URL contains /admin/user-access', async () => {
      await expect(page).toHaveURL(/.*\/admin\/user-access/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ userAccessPage }) => {
    await test.step('Navigate to User Access page', async () => {
      await userAccessPage.navigateToUserAccess();
    });

    await test.step('Verify page heading is "IC-PMS User Access"', async () => {
      await userAccessPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Module access matrix"', async () => {
      await userAccessPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the user access table with correct column headers', async ({ userAccessPage }) => {
    await test.step('Navigate to User Access page', async () => {
      await userAccessPage.navigateToUserAccess();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(adminData.userAccess);
      for (const header of tableHeaders) {
        await userAccessPage.verifyElementVisible(
          userAccessPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC004: Should display user access rows in the table', async ({ userAccessPage }) => {
    await test.step('Navigate to User Access page', async () => {
      await userAccessPage.navigateToUserAccess();
    });

    await test.step('Verify at least one user access row is displayed', async () => {
      const rowCount = await userAccessPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC005: Should verify all User Access page elements are present', async ({ userAccessPage }) => {
    await test.step('Navigate to User Access page', async () => {
      await userAccessPage.navigateToUserAccess();
    });

    await test.step('Verify all page elements: heading, subtitle and table with headers', async () => {
      await userAccessPage.verifyAllPageElements();
    });
  });
});
