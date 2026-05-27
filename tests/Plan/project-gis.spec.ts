import { test, expect } from '../../Fixtures/Plan/project-gis.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project GIS Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project GIS Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project GIS Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to GIS tab and verify URL', async ({ projectGisPage, page }) => {
    await test.step('Navigate to project GIS tab', async () => {
      await projectGisPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /gis-viewer', async () => {
      await expect(page).toHaveURL(/.*\/gis-viewer/);
    });
  });

  test('TC002: Should display GIS tab as active', async ({ projectGisPage }) => {
    await test.step('Navigate to project GIS tab', async () => {
      await projectGisPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify GIS tab is active', async () => {
      await projectGisPage.verifyGisTabActive();
    });
  });

  test('TC003: Should display project name on GIS tab', async ({ projectGisPage }) => {
    await test.step('Navigate to project GIS tab', async () => {
      await projectGisPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectGisPage.verifyElementVisible(projectGisPage.projectName);
    });
  });
});
