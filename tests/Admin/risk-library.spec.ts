import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('Admin — Risk Library', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Risk Library Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Risk Library Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Risk Library page and verify URL', async ({ riskLibraryPage, page }) => {
    await test.step('Navigate to Risk Library page', async () => {
      await riskLibraryPage.navigateToRiskLibrary();
    });

    await test.step('Verify URL contains /admin/risk-library', async () => {
      await expect(page).toHaveURL(/.*\/admin\/risk-library/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ riskLibraryPage }) => {
    await test.step('Navigate to Risk Library page', async () => {
      await riskLibraryPage.navigateToRiskLibrary();
    });

    await test.step('Verify page heading is "Risk Library"', async () => {
      await riskLibraryPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Curated, reusable risks"', async () => {
      await riskLibraryPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the New Risk Template button', async ({ riskLibraryPage }) => {
    await test.step('Navigate to Risk Library page', async () => {
      await riskLibraryPage.navigateToRiskLibrary();
    });

    await test.step('Verify New Risk Template button is visible', async () => {
      await riskLibraryPage.verifyNewRiskTemplateButtonVisible();
    });
  });

  test('TC004: Should display the search input on Risk Library page', async ({ riskLibraryPage }) => {
    await test.step('Navigate to Risk Library page', async () => {
      await riskLibraryPage.navigateToRiskLibrary();
    });

    await test.step('Verify search input is visible', async () => {
      await riskLibraryPage.verifySearchInputVisible();
    });
  });

  test('TC005: Should display Industry, Type and Sort filter dropdowns', async ({ riskLibraryPage }) => {
    await test.step('Navigate to Risk Library page', async () => {
      await riskLibraryPage.navigateToRiskLibrary();
    });

    await test.step('Verify all three filter selects are visible', async () => {
      await riskLibraryPage.verifyFilterSelectsVisible();
    });
  });

  test('TC006: Should verify all Risk Library page elements are present', async ({ riskLibraryPage }) => {
    await test.step('Navigate to Risk Library page', async () => {
      await riskLibraryPage.navigateToRiskLibrary();
    });

    await test.step('Verify all page elements: heading, subtitle, New Risk Template button, search and filters', async () => {
      await riskLibraryPage.verifyAllPageElements();
    });
  });
});
