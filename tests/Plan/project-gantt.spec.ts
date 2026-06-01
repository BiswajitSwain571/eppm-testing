import { test, expect } from '../../Fixtures/Plan/project-gantt.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Gantt Tab', () => {
  test.beforeEach(async () => {
    Logger.testStart('Project Gantt Tab Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Gantt Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Gantt tab and verify URL', async ({ projectGanttPage, page }) => {
    await test.step('Navigate to project Gantt tab', async () => {
      await projectGanttPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=gantt', async () => {
      await expect(page).toHaveURL(/.*tab=gantt/);
    });
  });

  test('TC002: Should display Gantt tab as active', async ({ projectGanttPage }) => {
    await test.step('Navigate to project Gantt tab', async () => {
      await projectGanttPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Gantt tab is active', async () => {
      await projectGanttPage.verifyGanttTabActive();
    });
  });

  test('TC003: Should display project name on Gantt tab', async ({ projectGanttPage }) => {
    await test.step('Navigate to project Gantt tab', async () => {
      await projectGanttPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectGanttPage.verifyElementVisible(projectGanttPage.projectName);
    });
  });
});
