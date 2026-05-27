import { test, expect } from '../../Fixtures/Plan/project-period-performance.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Period Performance Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Period Performance Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Period Performance Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Period Performance tab and verify URL', async ({ projectPeriodPerformancePage, page }) => {
    await test.step('Navigate to project Period Performance tab', async () => {
      await projectPeriodPerformancePage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=period-performance', async () => {
      await expect(page).toHaveURL(/.*tab=period-performance/);
    });
  });

  test('TC002: Should display Period Performance tab as active', async ({ projectPeriodPerformancePage }) => {
    await test.step('Navigate to project Period Performance tab', async () => {
      await projectPeriodPerformancePage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Period Performance tab is active', async () => {
      await projectPeriodPerformancePage.verifyPeriodPerformanceTabActive();
    });
  });

  test('TC003: Should display project name on Period Performance tab', async ({ projectPeriodPerformancePage }) => {
    await test.step('Navigate to project Period Performance tab', async () => {
      await projectPeriodPerformancePage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectPeriodPerformancePage.verifyElementVisible(projectPeriodPerformancePage.projectName);
    });
  });
});
