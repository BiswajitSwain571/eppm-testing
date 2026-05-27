import { test } from '../../Fixtures/Plan/project-activities.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Activities Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Activities Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Activities Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Activities tab and display it as active', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to project Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Activities tab is active', async () => {
      await projectActivitiesPage.verifyActivitiesTabActive();
    });
  });

  test('TC002: Should display project name on Activities tab', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to project Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.projectName);
    });
  });

  test('TC003: PRJ-ACT-POS-004: Should mark an activity as complete', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to project Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Mark the first in-progress activity as complete', async () => {
      test.fixme();
      // TODO: Find an activity with Complete button, click it, verify status changes to Completed
    });
  });

  test('TC004: PRJ-ACT-POS-005: Should delete an activity from the list', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to project Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Delete an activity and verify it is removed', async () => {
      test.fixme();
      // TODO: Open activity actions menu, click Delete, confirm, verify row is gone from the table
    });
  });

  test('TC005: PRJ-ACT-INT-010: Should reflect activity progress in the DPR section', async () => {
    test.fixme();
    // TODO: Update an activity's % complete, navigate to DPR tab, verify the DPR reflects the updated progress
  });
});
