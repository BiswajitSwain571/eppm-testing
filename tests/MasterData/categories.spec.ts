import { test, expect } from '../../Fixtures/MasterData/categories.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Manpower Categories', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Manpower Categories Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Manpower Categories Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Manpower Categories page and verify URL', async ({ categoriesPage, page }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify URL contains /admin/manpower-categories', async () => {
      await expect(page).toHaveURL(/.*\/admin\/manpower-categories/);
    });
  });

  test('TC002: Should display correct page heading', async ({ categoriesPage }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify page heading is "Manpower Categories"', async () => {
      const { expectedHeading } = getEnvData(masterData.categories);
      await categoriesPage.verifyElementVisible(categoriesPage.pageHeading);
      await categoriesPage.verifyText(categoriesPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display correct page subtitle', async ({ categoriesPage }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify subtitle describes category hierarchy', async () => {
      const { expectedSubtitle } = getEnvData(masterData.categories);
      await categoriesPage.verifyElementVisible(categoriesPage.pageSubtitle);
      await categoriesPage.verifyText(categoriesPage.pageSubtitle, expectedSubtitle);
    });
  });

  test('TC004: Should display Add Category button', async ({ categoriesPage }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify Add Category button is visible', async () => {
      await categoriesPage.verifyAddCategoryButtonVisible();
    });
  });

  test('TC005: Should display the categories table with correct column headers', async ({ categoriesPage }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify all column headers are present', async () => {
      const { tableHeaders } = getEnvData(masterData.categories);
      for (const header of tableHeaders) {
        await categoriesPage.verifyElementVisible(
          categoriesPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC006: Should display category rows in the table', async ({ categoriesPage }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify at least one category row is displayed', async () => {
      const rowCount = await categoriesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC007: Should verify all Manpower Categories page elements are present', async ({ categoriesPage }) => {
    await test.step('Navigate to Manpower Categories page', async () => {
      await categoriesPage.navigateToCategories();
    });

    await test.step('Verify all page elements: heading, subtitle, Add Category button and table', async () => {
      await categoriesPage.verifyAllPageElements();
    });
  });
});
