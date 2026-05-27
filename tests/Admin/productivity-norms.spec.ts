import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — Productivity Norms', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Productivity Norms Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Productivity Norms Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Productivity Norms page and verify URL', async ({ productivityNormsPage, page }) => {
    await test.step('Navigate to Productivity Norms page', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
    });

    await test.step('Verify URL contains /admin/productivity-norms', async () => {
      await expect(page).toHaveURL(/.*\/admin\/productivity-norms/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ productivityNormsPage }) => {
    await test.step('Navigate to Productivity Norms page', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
    });

    await test.step('Verify page heading is "Productivity Norms"', async () => {
      await productivityNormsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Activity-wise man-day and equipment-hour output rates"', async () => {
      await productivityNormsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display Add Norm button and category filter buttons', async ({ productivityNormsPage }) => {
    await test.step('Navigate to Productivity Norms page', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
    });

    await test.step('Verify Add Norm button is visible', async () => {
      await productivityNormsPage.verifyAddNormButtonVisible();
    });

    await test.step('Verify Manpower and Equipment filter buttons are visible', async () => {
      await productivityNormsPage.verifyCategoryFilterButtonsVisible();
    });
  });

  test('TC004: Should display the productivity norms table with correct column headers', async ({ productivityNormsPage }) => {
    await test.step('Navigate to Productivity Norms page', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(adminData.productivityNorms);
      for (const header of tableHeaders) {
        await productivityNormsPage.verifyElementVisible(
          productivityNormsPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC005: Should display productivity norm rows in the table', async ({ productivityNormsPage }) => {
    await test.step('Navigate to Productivity Norms page', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
    });

    await test.step('Verify at least one productivity norm row is displayed', async () => {
      const rowCount = await productivityNormsPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC006: Should verify all Productivity Norms page elements are present', async ({ productivityNormsPage }) => {
    await test.step('Navigate to Productivity Norms page', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
    });

    await test.step('Verify all page elements: heading, subtitle, Add Norm button, filter buttons and table', async () => {
      await productivityNormsPage.verifyAllPageElements();
    });
  });
});
