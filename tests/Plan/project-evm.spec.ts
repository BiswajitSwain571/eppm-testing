import { test, expect } from '../../Fixtures/Plan/project-evm.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project EVM Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project EVM Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project EVM Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to EVM tab and verify URL', async ({ projectEvmPage, page }) => {
    await test.step('Navigate to project EVM tab', async () => {
      await projectEvmPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=evm', async () => {
      await expect(page).toHaveURL(/.*tab=evm/);
    });
  });

  test('TC002: Should display EVM tab as active', async ({ projectEvmPage }) => {
    await test.step('Navigate to project EVM tab', async () => {
      await projectEvmPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify EVM tab is active', async () => {
      await projectEvmPage.verifyEvmTabActive();
    });
  });

  test('TC003: Should display Basic Values, Performance Metrics and Completion Metrics sections', async ({ projectEvmPage }) => {
    await test.step('Navigate to project EVM tab', async () => {
      await projectEvmPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify EVM sections are visible', async () => {
      await projectEvmPage.verifyEvmSections();
    });
  });
});
