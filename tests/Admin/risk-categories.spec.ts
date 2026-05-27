import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('Admin — Risk Categories', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Risk Categories Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Risk Categories Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Risk Categories page and verify URL', async ({ riskCategoriesPage, page }) => {
    await test.step('Navigate to Risk Categories page', async () => {
      await riskCategoriesPage.navigateToRiskCategories();
    });

    await test.step('Verify URL contains /admin/risk-categories', async () => {
      await expect(page).toHaveURL(/.*\/admin\/risk-categories/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ riskCategoriesPage }) => {
    await test.step('Navigate to Risk Categories page', async () => {
      await riskCategoriesPage.navigateToRiskCategories();
    });

    await test.step('Verify page heading is "Risk Categories"', async () => {
      await riskCategoriesPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Hierarchical master of Risk Category Types"', async () => {
      await riskCategoriesPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the New Type button', async ({ riskCategoriesPage }) => {
    await test.step('Navigate to Risk Categories page', async () => {
      await riskCategoriesPage.navigateToRiskCategories();
    });

    await test.step('Verify New Type button is visible', async () => {
      await riskCategoriesPage.verifyNewTypeButtonVisible();
    });
  });

  test('TC004: Should verify all Risk Categories page elements are present', async ({ riskCategoriesPage }) => {
    await test.step('Navigate to Risk Categories page', async () => {
      await riskCategoriesPage.navigateToRiskCategories();
    });

    await test.step('Verify all page elements: heading, subtitle and New Type button', async () => {
      await riskCategoriesPage.verifyAllPageElements();
    });
  });
});
