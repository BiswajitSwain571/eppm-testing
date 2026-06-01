import { test, expect } from '../../Fixtures/Plan/project-contracts.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Contracts Tab', () => {
  test.beforeEach(async () => {
    Logger.testStart('Project Contracts Tab Test');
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
