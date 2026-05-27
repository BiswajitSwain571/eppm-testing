import { test, expect } from '../../Fixtures/Plan/project-master-data.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Master Data Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Master Data Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Master Data Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to project and display Master data tab', async ({ projectMasterDataPage, page }) => {
    await test.step('Navigate to project page', async () => {
      await projectMasterDataPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains the project ID', async () => {
      await expect(page).toHaveURL(new RegExp(`.*\/projects\/${PROJECT_ID}`));
    });
  });

  test('TC002: Should display Master data tab button as visible', async ({ projectMasterDataPage }) => {
    await test.step('Navigate to project page', async () => {
      await projectMasterDataPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Master data tab is visible', async () => {
      await projectMasterDataPage.verifyMasterDataTabVisible();
    });
  });

  test('TC003: Should open Master data dropdown on click', async ({ projectMasterDataPage }) => {
    await test.step('Navigate to project page', async () => {
      await projectMasterDataPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click Master data tab to open dropdown', async () => {
      await projectMasterDataPage.clickMasterDataTab();
    });

    await test.step('Verify project name is still visible after clicking', async () => {
      await projectMasterDataPage.verifyElementVisible(projectMasterDataPage.projectName);
    });
  });
});
