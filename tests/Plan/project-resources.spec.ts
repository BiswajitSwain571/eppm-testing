import { test, expect } from '../../Fixtures/Plan/project-resources.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Resources Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Resources Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Resources Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Resources tab and verify URL', async ({ projectResourcesPage, page }) => {
    await test.step('Navigate to project Resources tab', async () => {
      await projectResourcesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=resources', async () => {
      await expect(page).toHaveURL(/.*tab=resources/);
    });
  });

  test('TC002: Should display Resources tab as active', async ({ projectResourcesPage }) => {
    await test.step('Navigate to project Resources tab', async () => {
      await projectResourcesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Resources tab is active', async () => {
      await projectResourcesPage.verifyResourcesTabActive();
    });
  });

  test('TC003: Should display Project Resource Pool heading', async ({ projectResourcesPage }) => {
    await test.step('Navigate to project Resources tab', async () => {
      await projectResourcesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Project Resource Pool heading is visible', async () => {
      await projectResourcesPage.verifyResourcePoolHeading();
    });
  });

  test('TC004: Should display project name on Resources tab', async ({ projectResourcesPage }) => {
    await test.step('Navigate to project Resources tab', async () => {
      await projectResourcesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectResourcesPage.verifyElementVisible(projectResourcesPage.projectName);
    });
  });
});
