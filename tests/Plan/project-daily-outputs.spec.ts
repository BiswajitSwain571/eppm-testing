import { test, expect } from '../../Fixtures/Plan/project-daily-outputs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Daily Outputs Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Daily Outputs Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Daily Outputs Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Daily Outputs tab and verify URL', async ({ projectDailyOutputsPage, page }) => {
    await test.step('Navigate to project Daily Outputs tab', async () => {
      await projectDailyOutputsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /daily-outputs', async () => {
      await expect(page).toHaveURL(/.*\/daily-outputs/);
    });
  });

  test('TC002: Should display Daily Outputs tab as active', async ({ projectDailyOutputsPage }) => {
    await test.step('Navigate to project Daily Outputs tab', async () => {
      await projectDailyOutputsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Daily Outputs tab is active', async () => {
      await projectDailyOutputsPage.verifyDailyOutputsTabActive();
    });
  });

  test('TC003: Should display project name on Daily Outputs tab', async ({ projectDailyOutputsPage }) => {
    await test.step('Navigate to project Daily Outputs tab', async () => {
      await projectDailyOutputsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectDailyOutputsPage.verifyElementVisible(projectDailyOutputsPage.projectName);
    });
  });
});
