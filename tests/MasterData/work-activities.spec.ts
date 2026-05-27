import { test, expect } from '../../Fixtures/MasterData/work-activities.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Work Activities', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Work Activities Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Work Activities Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Work Activities page and verify URL', async ({ workActivitiesPage, page }) => {
    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Verify URL contains /admin/work-activities', async () => {
      await expect(page).toHaveURL(/.*\/admin\/work-activities/);
    });
  });

  test('TC002: Should display correct page heading', async ({ workActivitiesPage }) => {
    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Verify page heading is "Work Activities"', async () => {
      const { expectedHeading } = getEnvData(masterData.workActivities);
      await workActivitiesPage.verifyElementVisible(workActivitiesPage.pageHeading);
      await workActivitiesPage.verifyText(workActivitiesPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display Add Activity and Delete All buttons', async ({ workActivitiesPage }) => {
    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Verify Add Activity button is visible', async () => {
      await workActivitiesPage.verifyAddActivityButtonVisible();
    });

    await test.step('Verify Delete All button is visible', async () => {
      await workActivitiesPage.verifyDeleteAllButtonVisible();
    });
  });

  test('TC004: Should display the work activities table with correct column headers', async ({ workActivitiesPage }) => {
    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Verify all column headers are present', async () => {
      const { tableHeaders } = getEnvData(masterData.workActivities);
      for (const header of tableHeaders) {
        await workActivitiesPage.verifyElementVisible(
          workActivitiesPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC005: Should display work activity rows in the table', async ({ workActivitiesPage }) => {
    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Verify at least one work activity row is displayed', async () => {
      const rowCount = await workActivitiesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC006: Should verify all Work Activities page elements are present', async ({ workActivitiesPage }) => {
    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Verify all page elements: heading, Add Activity button, Delete All button and table', async () => {
      await workActivitiesPage.verifyAllPageElements();
    });
  });
});
