import { test, expect } from '../../Fixtures/Plan/project-overview.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Overview Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Overview Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Overview Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to project Overview tab and verify URL', async ({ projectOverviewPage, page }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains the project ID', async () => {
      await expect(page).toHaveURL(new RegExp(`.*\/projects\/${PROJECT_ID}`));
    });
  });

  test('TC002: Should display project name and code on Overview tab', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify project name and code are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.projectName);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.projectCode);
    });
  });

  test('TC003: Should display Overview tab as active', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Overview tab is visible and active', async () => {
      await projectOverviewPage.verifyOverviewTabActive();
    });
  });

  test('TC004: Should display project key info cards on Overview tab', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Planned Start Date, Planned Finish Date and Priority are visible', async () => {
      await projectOverviewPage.verifyOverviewElements();
    });
  });

  test('TC005: Should display Edit button on Overview tab', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Edit button is visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.editButton);
    });
  });

  test('TC006: Should show Save and Cancel buttons after clicking Edit', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Click the Edit button', async () => {
      await projectOverviewPage.clickEditButton();
    });

    await test.step('Verify Save and Cancel buttons are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.saveButton);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.cancelButton);
    });
  });

  test('TC007: Should display all tab navigation buttons', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project Overview tab', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify main tab navigation buttons are visible', async () => {
      const { projectTabs } = getEnvData(planData.projectTabs);
      for (const tabName of projectTabs) {
        await projectOverviewPage.verifyElementVisible(
          projectOverviewPage.page.locator(`button:has-text("${tabName}")`).first(),
        );
      }
    });
  });

  test('TC008: PRJ-OVR-POS-002: Should show progress bar reflecting actual task completion', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project overview', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify progress bar is visible on the overview tab', async () => {
      test.fixme();
      // TODO: Locate progress bar element, verify its value matches the ratio of completed tasks
    });
  });

  test('TC009: PRJ-OVR-NEG-006: Should display an empty state on overview when no tasks exist', async ({ projectOverviewPage }) => {
    await test.step('Navigate to project overview', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify empty state is handled gracefully when no tasks are added', async () => {
      test.fixme();
      // TODO: Requires a project with zero tasks; verify overview shows empty/zero state
    });
  });
});
