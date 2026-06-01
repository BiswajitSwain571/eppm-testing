import { test, expect } from '../../Fixtures/Plan/project-baselines.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Baselines Tab', () => {
  test.beforeEach(async () => {
    Logger.testStart('Project Baselines Tab Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Baselines Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Baselines tab and verify URL', async ({ projectBaselinesPage, page }) => {
    await test.step('Navigate to project Baselines tab', async () => {
      await projectBaselinesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=baselines', async () => {
      await expect(page).toHaveURL(/.*tab=baselines/);
    });
  });

  test('TC002: Should display Baselines tab as active', async ({ projectBaselinesPage }) => {
    await test.step('Navigate to project Baselines tab', async () => {
      await projectBaselinesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Baselines tab is active', async () => {
      await projectBaselinesPage.verifyBaselinesTabActive();
    });
  });

  test('TC003: Should display project name on Baselines tab', async ({ projectBaselinesPage }) => {
    await test.step('Navigate to project Baselines tab', async () => {
      await projectBaselinesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectBaselinesPage.verifyElementVisible(projectBaselinesPage.projectName);
    });
  });
});
