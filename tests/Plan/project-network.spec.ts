import { test, expect } from '../../Fixtures/Plan/project-network.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Network Tab', () => {
  test.beforeEach(async () => {
    Logger.testStart('Project Network Tab Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Network Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Network tab and verify URL', async ({ projectNetworkPage, page }) => {
    await test.step('Navigate to project Network tab', async () => {
      await projectNetworkPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=network', async () => {
      await expect(page).toHaveURL(/.*tab=network/);
    });
  });

  test('TC002: Should display Network tab as active', async ({ projectNetworkPage }) => {
    await test.step('Navigate to project Network tab', async () => {
      await projectNetworkPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Network tab is active', async () => {
      await projectNetworkPage.verifyNetworkTabActive();
    });
  });

  test('TC003: Should display project name on Network tab', async ({ projectNetworkPage }) => {
    await test.step('Navigate to project Network tab', async () => {
      await projectNetworkPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectNetworkPage.verifyElementVisible(projectNetworkPage.projectName);
    });
  });
});
