import { test, expect } from '../../Fixtures/Plan/project-team.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Team Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Team Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Team Tab Test', 'COMPLETED');
  });

  test('TC001: PRJ-TEM-POS-001: Should display the Team tab with a list of members', async ({ projectTeamPage, page }) => {
    await test.step('Navigate to project Team tab', async () => {
      await projectTeamPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /team', async () => {
      await expect(page).toHaveURL(/.*\/team/);
    });

    await test.step('Verify team page elements are visible', async () => {
      await projectTeamPage.verifyTeamPageElements();
    });

    await test.step('Verify at least one team member is listed', async () => {
      const count = await projectTeamPage.getMemberRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC002: PRJ-TEM-POS-002: Should add a new member to the project team', async ({ projectTeamPage }) => {
    await test.step('Navigate to project Team tab', async () => {
      await projectTeamPage.navigateTo(PROJECT_ID);
    });

    await test.step('Add a new team member', async () => {
      test.fixme();
      // TODO: Click Add Member, search for a user, select role, confirm, verify member appears in the table
    });
  });

  test('TC003: PRJ-TEM-POS-003: Should change a team member\'s role', async ({ projectTeamPage }) => {
    await test.step('Navigate to project Team tab', async () => {
      await projectTeamPage.navigateTo(PROJECT_ID);
    });

    await test.step('Change role for an existing member', async () => {
      test.fixme();
      // TODO: Click Change Role on a member row, select a new role, save, verify updated role is displayed
    });
  });

  test('TC004: PRJ-TEM-POS-004: Should remove a member from the project team', async ({ projectTeamPage }) => {
    await test.step('Navigate to project Team tab', async () => {
      await projectTeamPage.navigateTo(PROJECT_ID);
    });

    await test.step('Remove a team member and verify they are gone', async () => {
      test.fixme();
      // TODO: Click Remove on a member, confirm dialog, verify row count decreases
    });
  });

  test('TC005: PRJ-TEM-POS-005: Should search for a team member by name', async ({ projectTeamPage }) => {
    await test.step('Navigate to project Team tab', async () => {
      await projectTeamPage.navigateTo(PROJECT_ID);
    });

    await test.step('Search for a member and verify filtered results', async () => {
      test.fixme();
      // TODO: Type a known member name in the search box, verify only matching rows are shown
    });
  });

  test('TC006: PRJ-TEM-NEG-006: Should deny project access after a member is removed', async () => {
    test.fixme();
    // TODO: Remove user B from the team, log in as user B, verify they cannot access the project
  });

  test('TC007: PRJ-TEM-INT-007: Should update the team member count shown on the project dashboard', async () => {
    test.fixme();
    // TODO: Add a member, navigate to project Overview/dashboard, verify the member count is incremented
  });
});
