import { test, expect } from '../../Fixtures/Plan/project-wbs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project WBS Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project WBS Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project WBS Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to WBS tab and verify URL', async ({ projectWbsPage, page }) => {
    await test.step('Navigate to project WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=wbs', async () => {
      await expect(page).toHaveURL(/.*tab=wbs/);
    });
  });

  test('TC002: Should display WBS tab as active', async ({ projectWbsPage }) => {
    await test.step('Navigate to project WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify WBS tab is active', async () => {
      await projectWbsPage.verifyWbsTabActive();
    });
  });

  test('TC003: Should display Apply Template, Generate with AI and Add WBS Node buttons', async ({ projectWbsPage }) => {
    await test.step('Navigate to project WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify WBS action buttons are visible', async () => {
      await projectWbsPage.verifyWbsElements();
    });
  });

  test('TC004: Should display Work Breakdown Structure heading', async ({ projectWbsPage }) => {
    await test.step('Navigate to project WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify WBS heading is visible', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.wbsHeading);
    });
  });

  test('TC005: Should display project name on WBS tab', async ({ projectWbsPage }) => {
    await test.step('Navigate to project WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.projectName);
    });
  });
});
