import { test, expect } from '../../Fixtures/Plan/project-cost-accounts.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Cost Accounts Tab', () => {
  test.beforeEach(async () => {
    Logger.testStart('Project Cost Accounts Tab Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Cost Accounts Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Cost Accounts tab and verify URL', async ({ projectCostAccountsPage, page }) => {
    await test.step('Navigate to project Cost Accounts tab', async () => {
      await projectCostAccountsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=cost-accounts', async () => {
      await expect(page).toHaveURL(/.*tab=cost-accounts/);
    });
  });

  test('TC002: Should display Cost Accounts tab as active', async ({ projectCostAccountsPage }) => {
    await test.step('Navigate to project Cost Accounts tab', async () => {
      await projectCostAccountsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Cost Accounts tab is active', async () => {
      await projectCostAccountsPage.verifyCostAccountsTabActive();
    });
  });

  test('TC003: Should display project name on Cost Accounts tab', async ({ projectCostAccountsPage }) => {
    await test.step('Navigate to project Cost Accounts tab', async () => {
      await projectCostAccountsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectCostAccountsPage.verifyElementVisible(projectCostAccountsPage.projectName);
    });
  });
});
