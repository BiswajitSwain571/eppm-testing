import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — Unit Rate Master', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Unit Rate Master Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Unit Rate Master Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Unit Rate Master page and verify URL', async ({ unitRateMasterPage, page }) => {
    await test.step('Navigate to Unit Rate Master page', async () => {
      await unitRateMasterPage.navigateToUnitRateMaster();
    });

    await test.step('Verify URL contains /admin/unit-rate-master', async () => {
      await expect(page).toHaveURL(/.*\/admin\/unit-rate-master/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ unitRateMasterPage }) => {
    await test.step('Navigate to Unit Rate Master page', async () => {
      await unitRateMasterPage.navigateToUnitRateMaster();
    });

    await test.step('Verify page heading is "Unit Rate Master"', async () => {
      await unitRateMasterPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Authoritative budgeted vs actual unit rates"', async () => {
      await unitRateMasterPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display all five category filter buttons', async ({ unitRateMasterPage }) => {
    await test.step('Navigate to Unit Rate Master page', async () => {
      await unitRateMasterPage.navigateToUnitRateMaster();
    });

    await test.step('Verify All, Equipment, Manpower, Material and Sub-Contract filter buttons are visible', async () => {
      await unitRateMasterPage.verifyCategoryFilterButtonsVisible();
    });
  });

  test('TC004: Should display the unit rate master table with correct column headers', async ({ unitRateMasterPage }) => {
    await test.step('Navigate to Unit Rate Master page', async () => {
      await unitRateMasterPage.navigateToUnitRateMaster();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(adminData.unitRateMaster);
      for (const header of tableHeaders) {
        await unitRateMasterPage.verifyElementVisible(
          unitRateMasterPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC005: Should display unit rate rows in the table', async ({ unitRateMasterPage }) => {
    await test.step('Navigate to Unit Rate Master page', async () => {
      await unitRateMasterPage.navigateToUnitRateMaster();
    });

    await test.step('Verify at least one unit rate row is displayed', async () => {
      const rowCount = await unitRateMasterPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC006: Should verify all Unit Rate Master page elements are present', async ({ unitRateMasterPage }) => {
    await test.step('Navigate to Unit Rate Master page', async () => {
      await unitRateMasterPage.navigateToUnitRateMaster();
    });

    await test.step('Verify all page elements: heading, subtitle, filter buttons and table', async () => {
      await unitRateMasterPage.verifyAllPageElements();
    });
  });
});
