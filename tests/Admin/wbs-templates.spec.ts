import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — WBS Templates', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('WBS Templates Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('WBS Templates Test', 'COMPLETED');
  });

  test('TC001: Should navigate to WBS Templates page and verify URL', async ({ wbsTemplatesPage, page }) => {
    await test.step('Navigate to WBS Templates page', async () => {
      await wbsTemplatesPage.navigateToWBSTemplates();
    });

    await test.step('Verify URL contains /admin/wbs-templates', async () => {
      await expect(page).toHaveURL(/.*\/admin\/wbs-templates/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ wbsTemplatesPage }) => {
    await test.step('Navigate to WBS Templates page', async () => {
      await wbsTemplatesPage.navigateToWBSTemplates();
    });

    await test.step('Verify page heading is "WBS Templates"', async () => {
      await wbsTemplatesPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Manage predefined Work Breakdown Structure templates"', async () => {
      await wbsTemplatesPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the Create Template button', async ({ wbsTemplatesPage }) => {
    await test.step('Navigate to WBS Templates page', async () => {
      await wbsTemplatesPage.navigateToWBSTemplates();
    });

    await test.step('Verify Create Template button is visible', async () => {
      await wbsTemplatesPage.verifyCreateTemplateButtonVisible();
    });
  });

  test('TC004: Should display the WBS Templates table with correct column headers', async ({ wbsTemplatesPage }) => {
    await test.step('Navigate to WBS Templates page', async () => {
      await wbsTemplatesPage.navigateToWBSTemplates();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(adminData.wbsTemplates);
      for (const header of tableHeaders) {
        await wbsTemplatesPage.verifyElementVisible(
          wbsTemplatesPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC005: Should display WBS template rows in the table', async ({ wbsTemplatesPage }) => {
    await test.step('Navigate to WBS Templates page', async () => {
      await wbsTemplatesPage.navigateToWBSTemplates();
    });

    await test.step('Verify at least one WBS template row is displayed', async () => {
      const rowCount = await wbsTemplatesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC006: Should verify all WBS Templates page elements are present', async ({ wbsTemplatesPage }) => {
    await test.step('Navigate to WBS Templates page', async () => {
      await wbsTemplatesPage.navigateToWBSTemplates();
    });

    await test.step('Verify all page elements: heading, subtitle, Create Template button and table', async () => {
      await wbsTemplatesPage.verifyAllPageElements();
    });
  });
});
