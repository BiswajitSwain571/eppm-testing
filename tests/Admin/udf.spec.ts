import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — User Defined Fields', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('User Defined Fields Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('User Defined Fields Test', 'COMPLETED');
  });

  test('TC001: Should navigate to UDF page and verify URL', async ({ udfPage, page }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify URL contains /admin/udf', async () => {
      await expect(page).toHaveURL(/.*\/admin\/udf/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ udfPage }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify page heading is "User Defined Fields"', async () => {
      await udfPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Define custom fields for activities"', async () => {
      await udfPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the New Field button', async ({ udfPage }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify New Field button is visible', async () => {
      await udfPage.verifyNewFieldButtonVisible();
    });
  });

  test('TC004: Should display entity filter buttons from test data', async ({ udfPage }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify Activity, Resource Assignment, WBS and Project filter buttons are visible', async () => {
      await udfPage.verifyEntityFilterButtonsVisible();
    });
  });

  test('TC005: Should display scope filter buttons on UDF page', async ({ udfPage }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify Global (org-wide) and Per-project scope buttons are visible', async () => {
      await udfPage.verifyScopeButtonsVisible();
    });
  });

  test('TC006: Should verify entity and scope filters match test data', async ({ udfPage }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify all entity filters from test data are present', async () => {
      const { entityFilters } = getEnvData(adminData.udf);
      for (const filter of entityFilters) {
        await udfPage.verifyElementVisible(udfPage.page.locator(`button:has-text("${filter}")`));
      }
    });

    await test.step('Verify all scope filters from test data are present', async () => {
      const { scopeFilters } = getEnvData(adminData.udf);
      for (const filter of scopeFilters) {
        await udfPage.verifyElementVisible(udfPage.page.locator(`button:has-text("${filter}")`));
      }
    });
  });

  test('TC007: Should verify all UDF page elements are present', async ({ udfPage }) => {
    await test.step('Navigate to User Defined Fields page', async () => {
      await udfPage.navigateToUDF();
    });

    await test.step('Verify all page elements: heading, subtitle, New Field button, entity and scope filters', async () => {
      await udfPage.verifyAllPageElements();
    });
  });
});
