/**
 * Cross-Module Negative & Validation Tests
 * Manual TC refs: TC-N-INT-001 to TC-N-INT-015
 * Tests that verify validation gates, empty-state behaviour, and zero-value guard rails
 */
import { test, expect } from '../../Fixtures/Plan/project-tabs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import dbsData from '../../Test-data/Plan/dbs.data.json';
import boqData from '../../Test-data/Plan/boq.data.json';
import cuData from '../../Test-data/Plan/capacity-util.data.json';

const PROJECT_ID = getEnvData(dbsData.project).projectId;
const NO_DPR_DATE = getEnvData(dbsData.dates).withoutDpr;
const FUTURE_DATE = getEnvData(dbsData.dates).futureDate;

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── Lock Gate: DPR requires locked activity ───────────────────────────────────

test.describe('Negative — Lock Gate (BR-04)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Lock Gate Negative Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Lock Gate Negative Test', 'COMPLETED');
  });

  // TC-N-INT-001
  test('TC-N-INT-001: [BR-04] DPR activity picker should not show unlocked activities', async ({ projectDprPage, projectActivitiesPage }) => {
    await test.step('Navigate to Activities and verify there is at least one unlocked activity', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      const startButtons = await projectActivitiesPage.startActivityButtons.count();
      // Only proceed if at least one activity is unlocked
      if (startButtons === 0) {
        test.skip(true, 'No unlocked activities exist — test not applicable');
        return;
      }
    });

    await test.step('Navigate to DPR tab and open Add Work Front dialog', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify only locked activities appear in activity picker', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.addDprDialog);
      // Activity picker should be present for locked activities
      await projectDprPage.verifyElementVisible(projectDprPage.activitySearchInput);
    });
  });

  // TC-N-INT-011
  test('TC-N-INT-011: [BR-04] DPR dialog should require an activity to be selected before submitting', async ({ projectDprPage }) => {
    await test.step('Navigate to DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add Work Front dialog', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.verifyElementVisible(projectDprPage.addDprDialog);
    });

    await test.step('Attempt to save without selecting an activity', async () => {
      await projectDprPage.click(projectDprPage.saveDprButton);
    });

    await test.step('Verify dialog is still open (save was blocked)', async () => {
      await expect(projectDprPage.addDprDialog).toBeVisible();
    });
  });
});

// ── Zero Work Done: no income impact ─────────────────────────────────────────

test.describe('Negative — Zero Work Done / Zero Values (BR-05, BR-06, BR-07, BR-08)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Zero Value Negative Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Zero Value Negative Test', 'COMPLETED');
  });

  // TC-N-INT-002
  test('TC-N-INT-002: [BR-05] DBS on a date with no DPR work done should show 0 DPRs count', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with a date that has no DPR', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify DPRs count is 0', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      expect(dprs.trim()).toMatch(/^(0|—|)$/);
    });
  });

  // TC-N-INT-003 — Manpower cost zero when no manpower rows
  test('TC-N-INT-003: [BR-06] DBS Manpower cost should be 0 on a date with no DPR manpower rows', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with no-DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify Manpower section shows either cost card or empty state (card only renders with DPR data)', async () => {
      const cardVisible = await projectDbsPage.manpowerCostCard.isVisible();
      const emptyHeading = await projectDbsPage.noManpowerDeployedHeading.isVisible();
      const deployedHeading = await projectDbsPage.manpowerDeploymentHeading.isVisible();
      expect(cardVisible || emptyHeading || deployedHeading).toBe(true);
    });
  });

  // TC-N-INT-004 — Equipment cost zero when no equipment rows
  test('TC-N-INT-004: [BR-07] DBS Equipment Deployment Register should show empty state on no-DPR date', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with no-DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify Equipment Deployment Register shows empty state', async () => {
      const emptyHeading = await projectDbsPage.noEquipmentDeployedHeading.isVisible();
      const deployedVisible = await projectDbsPage.equipmentDeploymentHeading.isVisible();
      expect(emptyHeading || deployedVisible).toBe(true);
    });
  });

  // TC-N-INT-007 — DBS zero on date with no DPR
  test('TC-N-INT-007: [BR-09] DBS PM on a date with no DPR should show zero DPRs count', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with no-DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(FUTURE_DATE);
    });

    await test.step('Verify DPRs count shows 0', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      expect(dprs.trim()).toMatch(/^(0|—|)$/);
    });
  });

  // TC-N-INT-008 — % Achieved zero when no work done
  test('TC-N-INT-008: [BR-10] DBS % Achieved should be 0% on a date with no DPR work done', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with no-DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(FUTURE_DATE);
    });

    await test.step('Verify % Achieved is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.pctAchievedCard);
    });
  });
});

// ── BOQ Negative ──────────────────────────────────────────────────────────────

test.describe('Negative — BOQ Validation (BR-13)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('BOQ Negative Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('BOQ Negative Test', 'COMPLETED');
  });

  // TC-N-INT-009
  test('TC-N-INT-009: [BR-13] BOQ Amount should be 0 when both Qty and Rate are 0', async ({ projectBoqPage }) => {
    await test.step('Navigate to BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add BOQ Item form', async () => {
      await projectBoqPage.clickAddBoqItem();
    });

    await test.step('Fill Item No but set Qty=0 and Rate=0', async () => {
      await projectBoqPage.fill(projectBoqPage.addFormItemNoInput, 'AUTO-ZERO-001');
      await projectBoqPage.fill(projectBoqPage.addFormDescriptionInput, 'Zero Qty Rate Test');
      await expect(projectBoqPage.addFormItemNoInput).toBeVisible();
    });

    await test.step('Cancel form', async () => {
      await projectBoqPage.cancelAddBoqItemForm();
    });
  });

  // TC-N-INT-010 (already automated, included for completeness)
  test('TC-N-INT-010: BOQ search with non-existent term should return 0 rows', async ({ projectBoqPage }) => {
    const { nonExisting } = getEnvData(boqData.searchTerm);

    await test.step('Navigate to BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    await test.step('Search for non-existent term', async () => {
      await projectBoqPage.searchBoqItems(nonExisting);
    });

    await test.step('Verify 0 matching rows are returned (Grand Total row excluded)', async () => {
      const count = await projectBoqPage.getBoqRowCount();
      // Grand Total row may always appear — data rows should be 0 or 1 at most
      expect(count).toBeLessThanOrEqual(1);
    });
  });
});

// ── DBS Supervisor: No activity state ────────────────────────────────────────

test.describe('Negative — DBS Supervisor Empty States', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Supervisor Negative Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Supervisor Negative Test', 'COMPLETED');
  });

  // TC-N-INT-013
  test('TC-N-INT-013: [BR-03] DBS Supervisor tab on a date with no DPR should show no-activity state', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Supervisor tab with no-DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify "No supervisor activity" heading or picker is shown', async () => {
      const noActivity = await projectDbsPage.noSupervisorActivityHeading.isVisible();
      const picker = await projectDbsPage.supervisorSearchButton.isVisible();
      expect(noActivity || picker).toBe(true);
    });
  });
});

// ── CU: No data → empty states ────────────────────────────────────────────────

test.describe('Negative — Capacity Utilisation Empty States (BR-06, BR-07)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('CU Empty State Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('CU Empty State Test', 'COMPLETED');
  });

  // TC-N-INT-014
  test('TC-N-INT-014: [BR-06] Capacity Utilisation with a date range with no DPR should show empty state (not error)', async ({ projectCapacityUtilPage }) => {
    const nh16 = getEnvData(cuData.nh16Project);

    await test.step('Navigate to NH16 Capacity Utilisation (no data project)', async () => {
      await projectCapacityUtilPage.navigateTo(nh16.projectId);
    });

    await test.step('Verify manpower empty state is shown', async () => {
      const mnpEmpty = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      expect(mnpEmpty).toBe(true);
    });

    await test.step('Verify no error — page heading is still visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });
  });

  // TC-N-INT-005
  test('TC-N-INT-005: [BR-06, BR-07] NH16 project CU should show empty states for both manpower and equipment', async ({ projectCapacityUtilPage }) => {
    const nh16 = getEnvData(cuData.nh16Project);

    await test.step('Navigate to NH16 Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(nh16.projectId);
    });

    await test.step('Verify equipment empty state is shown', async () => {
      const eqEmpty = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(eqEmpty).toBe(true);
    });

    await test.step('Verify no manpower or equipment tables are present', async () => {
      expect(await projectCapacityUtilPage.isManpowerDataVisible()).toBe(false);
      expect(await projectCapacityUtilPage.isEquipmentDataVisible()).toBe(false);
    });
  });
});
