import { test, expect } from '../../Fixtures/MasterData/employment-types.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Employment Types', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Employment Types Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Employment Types Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Employment Types page and verify URL', async ({ employmentTypesPage, page }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify URL contains /admin/employment-types', async () => {
      await expect(page).toHaveURL(/.*\/admin\/employment-types/);
    });
  });

  test('TC002: Should display correct page heading', async ({ employmentTypesPage }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify page heading is "Employment Types"', async () => {
      const { expectedHeading } = getEnvData(masterData.employmentTypes);
      await employmentTypesPage.verifyElementVisible(employmentTypesPage.pageHeading);
      await employmentTypesPage.verifyText(employmentTypesPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display correct page subtitle', async ({ employmentTypesPage }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify subtitle describes the Employment Type field purpose', async () => {
      const { expectedSubtitle } = getEnvData(masterData.employmentTypes);
      await employmentTypesPage.verifyElementVisible(employmentTypesPage.pageSubtitle);
      await employmentTypesPage.verifyText(employmentTypesPage.pageSubtitle, expectedSubtitle);
    });
  });

  test('TC004: Should display Add Type button', async ({ employmentTypesPage }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify Add Type button is visible', async () => {
      await employmentTypesPage.verifyAddTypeButtonVisible();
    });
  });

  test('TC005: Should display the employment types table with correct column headers', async ({ employmentTypesPage }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify all column headers are present', async () => {
      const { tableHeaders } = getEnvData(masterData.employmentTypes);
      for (const header of tableHeaders) {
        await employmentTypesPage.verifyElementVisible(
          employmentTypesPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC006: Should display employment type rows in the table', async ({ employmentTypesPage }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify at least one employment type row is displayed', async () => {
      const rowCount = await employmentTypesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC007: Should verify all Employment Types page elements are present', async ({ employmentTypesPage }) => {
    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Verify all page elements: heading, subtitle, Add Type button and table', async () => {
      await employmentTypesPage.verifyAllPageElements();
    });
  });
});
