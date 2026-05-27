import { test, expect } from '../../Fixtures/Plan/project-contracts.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Contracts Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Contracts Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Contracts Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Contracts tab and verify URL', async ({ projectContractsPage, page }) => {
    await test.step('Navigate to project Contracts tab', async () => {
      await projectContractsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /contracts', async () => {
      await expect(page).toHaveURL(/.*\/contracts/);
    });
  });

  test('TC002: Should display Contracts tab as active', async ({ projectContractsPage }) => {
    await test.step('Navigate to project Contracts tab', async () => {
      await projectContractsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Contracts tab is active', async () => {
      await projectContractsPage.verifyContractsTabActive();
    });
  });

  test('TC003: Should display Contracts heading', async ({ projectContractsPage }) => {
    await test.step('Navigate to project Contracts tab', async () => {
      await projectContractsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Contracts heading is visible', async () => {
      await projectContractsPage.verifyContractsHeading();
    });
  });
});
