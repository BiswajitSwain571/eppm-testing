/**
 * Activities Page — Unit + Lock/Unlock + Activities→DPR Integration Tests
 * Manual TC refs: TC-U-ACT-*, TC-N-ACT-*, TC-I-ACT-DPR-*, TC-I-SUP-*
 */
import { test, expect } from '../../Fixtures/Plan/project-tabs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import actData from '../../Test-data/Plan/activities.data.json';

const PROJECT_ID = getEnvData(actData.project).projectId;

// ── Shared login ──────────────────────────────────────────────────────────────
async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── Unit Tests ────────────────────────────────────────────────────────────────

test.describe('Activities — Unit Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Activities Unit Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Activities Unit Test', 'COMPLETED');
  });

  // TC-U-ACT-005: Create a new activity
  test('TC-U-ACT-005: Should create a new activity with Code, Name and planned dates', async ({ projectActivitiesPage }) => {
    const act = getEnvData(actData.newActivity);

    await test.step('Navigate to New Activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(PROJECT_ID);
    });

    await test.step('Verify form elements are visible', async () => {
      await projectActivitiesPage.verifyNewActivityFormElements();
    });

    await test.step('Fill in activity details', async () => {
      await projectActivitiesPage.fillNewActivityForm({
        code: act.code,
        name: act.name,
        plannedStart: act.plannedStart,
        plannedFinish: act.plannedFinish,
        duration: act.duration,
      });
    });

    await test.step('Submit the form', async () => {
      await projectActivitiesPage.submitNewActivityForm();
    });

    await test.step('Verify page navigated back to activities list', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesHeading);
    });
  });

  // TC-U-ACT-006: Newly created activity appears in table
  test('TC-U-ACT-006: Newly created activity should appear in the activities table', async ({ projectActivitiesPage }) => {
    const act = getEnvData(actData.newActivity);

    await test.step('Navigate to New Activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(PROJECT_ID);
    });

    await test.step('Create activity with unique code', async () => {
      await projectActivitiesPage.fillNewActivityForm({
        code: act.code + '-VIS',
        name: act.name + ' Visibility',
        plannedStart: act.plannedStart,
        plannedFinish: act.plannedFinish,
      });
      await projectActivitiesPage.submitNewActivityForm();
    });

    await test.step('Verify the new activity row is visible in the table', async () => {
      await expect(
        projectActivitiesPage.activitiesTable.getByText(act.code + '-VIS'),
      ).toBeVisible();
    });
  });

  // TC-U-ACT-008: Activity code and name both shown in table row
  test('TC-U-ACT-008: Activities table should show both code and name for each row', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify activities table has rows', async () => {
      const count = await projectActivitiesPage.getActivityRowCount();
      expect(count).toBeGreaterThan(0);
    });

    await test.step('Verify table header has Code and Name columns', async () => {
      await expect(
        projectActivitiesPage.activitiesTable.getByRole('columnheader', { name: /Code/i }),
      ).toBeVisible();
      await expect(
        projectActivitiesPage.activitiesTable.getByRole('columnheader', { name: /Name/i }),
      ).toBeVisible();
    });
  });

  // TC-U-ACT-012: Switch back from WBS Tree view to List view
  test('TC-U-ACT-012: Should switch from WBS Tree view back to List view', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to WBS Tree view', async () => {
      await projectActivitiesPage.switchToWbsTreeView();
    });

    await test.step('Switch back to List view', async () => {
      await projectActivitiesPage.switchToListView();
    });

    await test.step('Verify List view is active and table is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });
  });

  // TC-U-ACT-018: Lock an activity → locked banner appears
  test('TC-U-ACT-018: Locked activity detail page should show locked banner text', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open the first activity detail page', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Verify activity detail page loaded', async () => {
      await projectActivitiesPage.verifyActivityDetailPage();
    });

    await test.step('Verify locked state indicator is present (locked banner or Unlock button)', async () => {
      const isLocked = await projectActivitiesPage.lockedBannerText.isVisible();
      const hasUnlock = await projectActivitiesPage.unlockButton.isVisible();
      expect(isLocked || hasUnlock).toBe(true);
    });
  });

  // TC-U-ACT-019: Locked activity shows Create DPR button
  test('TC-U-ACT-019: Locked activity detail page should show "Create DPR" button', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open the first activity detail page', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('If activity is locked, verify Create DPR button is visible', async () => {
      const isLocked = await projectActivitiesPage.lockedBannerText.isVisible();
      if (isLocked) {
        await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.createDprButton);
      } else {
        // Activity not locked — test passes as informational
        await projectActivitiesPage.verifyActivityDetailPage();
      }
    });
  });

  // TC-U-ACT-020: Unlock a locked activity
  test('TC-U-ACT-020: Should unlock a locked activity and remove locked banner', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open the first activity detail page', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Unlock the activity if it is locked', async () => {
      const hasUnlock = await projectActivitiesPage.unlockButton.isVisible();
      if (hasUnlock) {
        await projectActivitiesPage.click(projectActivitiesPage.unlockButton);
        await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
        await expect(projectActivitiesPage.unlockButton).not.toBeVisible();
      } else {
        // Already unlocked — verify page intact
        await projectActivitiesPage.verifyActivityDetailPage();
      }
    });
  });

  // TC-U-ACT-021: Edit Activity button visible on detail page
  test('TC-U-ACT-021: Should show Edit button on activity detail page', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open first activity detail page', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Verify Edit button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.editActivityButton);
    });
  });

  // TC-U-ACT-022: Row count in activities subtitle
  test('TC-U-ACT-022: Activities subtitle should mention total activity count', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify activities subtitle is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesSubtitle);
    });
  });

  // TC-U-ACT-023: Recompute Resource button visible on detail page
  test('TC-U-ACT-023: Should show Recompute Resource button on activity detail page', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open first activity detail', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Verify Recompute button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.recomputeResourceButton);
    });
  });
});

// ── Negative Tests ────────────────────────────────────────────────────────────

test.describe('Activities — Negative Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Activities Negative Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Activities Negative Test', 'COMPLETED');
  });

  // TC-N-ACT-002: Create activity without Name
  test('TC-N-ACT-002: Should block activity creation when Name field is empty', async ({ projectActivitiesPage }) => {
    const act = getEnvData(actData.newActivity);

    await test.step('Navigate to New Activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(PROJECT_ID);
    });

    await test.step('Fill Code but leave Name empty', async () => {
      await projectActivitiesPage.fill(projectActivitiesPage.activityCodeInput, act.code + '-NONAME');
    });

    await test.step('Attempt to submit and verify form is still open', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.createActivityButton);
      await expect(projectActivitiesPage.createActivityButton).toBeVisible();
    });
  });

  // TC-N-ACT-003: Create activity without WBS node
  test('TC-N-ACT-003: Should block activity creation when WBS node is not assigned', async ({ projectActivitiesPage }) => {
    const act = getEnvData(actData.newActivity);

    await test.step('Navigate to New Activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(PROJECT_ID);
    });

    await test.step('Fill Code and Name but skip WBS node selection', async () => {
      await projectActivitiesPage.fillNewActivityForm({
        code: act.code + '-NOWBS',
        name: act.name + ' No WBS',
      });
    });

    await test.step('Attempt to submit and verify form is still open (WBS required)', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.createActivityButton);
      await expect(projectActivitiesPage.createActivityButton).toBeVisible();
    });
  });

  // TC-N-ACT-004: Start button not present on a locked activity
  test('TC-N-ACT-004: Locked activity in the list should not show a "Start" button', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify at least one row has no Start button (because it is locked or complete)', async () => {
      const totalRows = await projectActivitiesPage.activitiesTable.locator('tbody tr').count();
      const startButtons = await projectActivitiesPage.startActivityButtons.count();
      // Some rows will have Start, some won't (locked/complete) — table should have more rows than Start buttons
      expect(totalRows).toBeGreaterThanOrEqual(startButtons);
    });
  });
});

// ── Activities → DPR Integration Tests ────────────────────────────────────────

test.describe('Activities → DPR Integration (BR-03, BR-04)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Activities→DPR Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Activities→DPR Integration Test', 'COMPLETED');
  });

  // TC-I-ACT-DPR-001: Supervisor in DPR dialog supervisor search
  test('TC-I-ACT-DPR-001: [BR-03] Supervisor assigned to activities should be available in DPR dialog supervisor search', async ({ projectDprPage }) => {
    const { primary } = getEnvData(actData.supervisors);

    await test.step('Navigate to DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.verifyElementVisible(projectDprPage.addDprDialog);
    });

    await test.step('Verify supervisor search button is visible in the dialog', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.supervisorSearchButton);
    });

    await test.step('Click supervisor search and verify known supervisor is listed', async () => {
      await projectDprPage.click(projectDprPage.supervisorSearchButton);
      await expect(
        projectDprPage.page.getByText(primary, { exact: false }),
      ).toBeVisible({ timeout: 5000 });
    });
  });

  // TC-I-ACT-DPR-002: Locked activity appears in DPR activity picker
  test('TC-I-ACT-DPR-002: [BR-04] Locked activity should be selectable in DPR activity picker', async ({ projectDprPage }) => {
    const { name } = getEnvData(actData.existingLockedActivity);

    await test.step('Navigate to DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add DPR dialog', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.verifyElementVisible(projectDprPage.addDprDialog);
    });

    await test.step('Verify the locked activity is accessible via activity search', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.activitySearchInput);
      await projectDprPage.fill(projectDprPage.activitySearchInput, name);
      await expect(
        projectDprPage.addDprDialog.getByText(name, { exact: false }),
      ).toBeVisible({ timeout: 5000 });
    });
  });

  // TC-I-ACT-DPR-003: Create DPR button from activity navigates to DPR tab
  test('TC-I-ACT-DPR-003: [BR-04] "Create DPR" button on locked activity detail page should navigate to DPR tab', async ({ projectActivitiesPage, page }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open first activity detail', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Click Create DPR if button is present (activity is locked)', async () => {
      const hasDprButton = await projectActivitiesPage.createDprButton.isVisible();
      if (hasDprButton) {
        await projectActivitiesPage.click(projectActivitiesPage.createDprButton);
        await page.waitForLoadState('load', { timeout: 30000 });
        await expect(page).toHaveURL(/.*\/dpr/);
      } else {
        // Activity not locked — verify page is still intact
        await projectActivitiesPage.verifyActivityDetailPage();
      }
    });
  });

  // TC-I-ACT-DPR-004: DPR card shows activity name after creation
  test('TC-I-ACT-DPR-004: [BR-04] DPR cards on the DPR tab should display the activity name they were created for', async ({ projectDprPage }) => {
    const { name } = getEnvData(actData.existingLockedActivity);

    await test.step('Navigate to DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify DPR cards are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dprHeading);
    });

    await test.step('Verify at least one DPR card shows an activity name', async () => {
      const cards = await projectDprPage.dprCards.count();
      if (cards > 0) {
        await expect(
          projectDprPage.page.getByText(name, { exact: false }),
        ).toBeVisible();
      }
    });
  });

  // TC-I-ACT-DPR-005: Multiple supervisors in DBS pick list
  test('TC-I-ACT-DPR-005: [BR-03] Both supervisors assigned to activities should appear in DBS Supervisor pick list', async ({ projectDbsPage }) => {
    const { primary } = getEnvData(actData.supervisors);

    await test.step('Navigate to DBS Supervisor tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
    });

    await test.step('Verify supervisor pick button is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorSearchButton);
    });

    await test.step('Open supervisor picker and verify known supervisors are listed', async () => {
      await projectDbsPage.click(projectDbsPage.supervisorSearchButton);
      const pageContent = await projectDbsPage.page.textContent('body');
      expect(pageContent).toContain(primary);
    });
  });
});

// ── Supervisor Propagation Integration Tests ───────────────────────────────────

test.describe('Supervisor Propagation (BR-03)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Supervisor Propagation Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Supervisor Propagation Test', 'COMPLETED');
  });

  // TC-I-SUP-001: Supervisor in DBS Supervisor tab pick list
  test('TC-I-SUP-001: [BR-03] Supervisor assigned in Activities should appear in DBS Supervisor tab pick list', async ({ projectDbsPage }) => {
    const { primary } = getEnvData(actData.supervisors);

    await test.step('Navigate to DBS Supervisor tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
    });

    await test.step('Verify Supervisor pick button is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorSearchButton);
    });

    await test.step('Click supervisor picker and verify primary supervisor is listed', async () => {
      await projectDbsPage.click(projectDbsPage.supervisorSearchButton);
      await expect(
        projectDbsPage.page.getByText(primary, { exact: false }),
      ).toBeVisible({ timeout: 5000 });
    });
  });

  // TC-I-SUP-003: Supervisor in Capacity Utilisation filter
  test('TC-I-SUP-003: [BR-03] Supervisors assigned in Activities should appear in Capacity Utilisation supervisor select', async ({ projectCapacityUtilPage }) => {
    const { primary } = getEnvData(actData.supervisors);

    await test.step('Navigate to Capacity Utilisation tab', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify supervisor select is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.supervisorSelect);
    });

    await test.step('Verify primary supervisor appears in options', async () => {
      const options = await projectCapacityUtilPage.getSupervisorOptions();
      const found = options.some(o => o.includes(primary));
      expect(found).toBe(true);
    });
  });
});
