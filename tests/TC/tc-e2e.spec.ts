/**
 * End-to-End Workflow Tests — Full pipeline: WBS → Activities → BOQ → DPR → DBS → Capacity Util
 * Manual TC refs: TC-E2E-001 to TC-E2E-008
 *
 * These tests verify that data flows correctly across the entire system.
 * They require the DEMO project to have seeded data including at least one locked activity
 * and at least one DPR submitted on 2026-05-21.
 */
import { test, expect } from '../../Fixtures/Plan/project-tabs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import dbsData from '../../Test-data/Plan/dbs.data.json';
import actData from '../../Test-data/Plan/activities.data.json';

const PROJECT_ID = getEnvData(dbsData.project).projectId;
const DPR_DATE = getEnvData(dbsData.dates).withDpr;

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── E2E Workflows ─────────────────────────────────────────────────────────────

test.describe('E2E — Full Pipeline Workflows', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('E2E Workflow Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('E2E Workflow Test', 'COMPLETED');
  });

  // TC-E2E-001: Happy Path
  test('TC-E2E-001: Happy Path — Navigate WBS → Activities → DBS and verify BOQ Value > 0 after DPR', async ({
    projectWbsPage,
    projectActivitiesPage,
    projectDbsPage,
  }) => {
    await test.step('Step 1: Verify WBS structure exists', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
      const nodeCount = await projectWbsPage.getWbsNodeCount();
      expect(nodeCount).toBeGreaterThan(0);
    });

    await test.step('Step 2: Verify activities exist under WBS nodes', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      const actCount = await projectActivitiesPage.getActivityRowCount();
      expect(actCount).toBeGreaterThan(0);
    });

    await test.step('Step 3: Navigate to DBS PM tab for DPR date and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Step 4: Verify Total BOQ Value is greater than zero', async () => {
      const boqValue = await projectDbsPage.getTotalBoqValue();
      expect(boqValue.trim()).not.toBe('0');
      expect(boqValue.trim()).not.toBe('—');
    });

    await test.step('Step 5: Verify DPRs count is greater than zero', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      const count = parseInt(dprs, 10);
      expect(count).toBeGreaterThan(0);
    });
  });

  // TC-E2E-002: Manpower Pipeline
  test('TC-E2E-002: Manpower Pipeline — DPR manpower rows appear in DBS Manpower cost AND CU manpower table', async ({
    projectDbsPage,
    projectCapacityUtilPage,
  }) => {
    await test.step('Step 1: Navigate to DBS PM tab for DPR date and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Step 2: Verify Manpower cost card is visible in DBS', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerCostCard);
    });

    await test.step('Step 3: Navigate to Capacity Utilisation for same project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Step 4: Verify manpower table is visible in CU (not empty state)', async () => {
      const isMnpVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isMnpVisible).toBe(true);
    });

    await test.step('Step 5: Verify manpower table has rows', async () => {
      const rowCount = await projectCapacityUtilPage.getManpowerRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  // TC-E2E-003: Equipment Pipeline
  test('TC-E2E-003: Equipment Pipeline — DPR equipment rows appear in DBS Machinery cost AND CU equipment table', async ({
    projectDbsPage,
    projectCapacityUtilPage,
  }) => {
    await test.step('Step 1: Navigate to DBS PM tab for DPR date and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Step 2: Verify Machinery cost card is visible in DBS', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.machineryCostCard);
    });

    await test.step('Step 3: Navigate to Capacity Utilisation for same project', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
    });

    await test.step('Step 4: Verify equipment table is visible in CU (not empty state)', async () => {
      const isEqVisible = await projectCapacityUtilPage.isEquipmentDataVisible();
      expect(isEqVisible).toBe(true);
    });
  });

  // TC-E2E-004: Financial Integrity — Contribution = Income − Expense
  test('TC-E2E-004: Financial Integrity — DBS Contribution should equal Income minus Expense', async ({
    projectDbsPage,
  }) => {
    await test.step('Step 1: Navigate to DBS PM tab for DPR date and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Step 2: Read Income, Expense and Contribution', async () => {
      const incomeText = await projectDbsPage.getTotalIncome();
      const expenseText = await projectDbsPage.getTotalExpense();
      const contributionText = await projectDbsPage.getContribution();

      const parseVal = (t: string) => parseFloat(t.replace(/[^0-9.\-]/g, '')) || 0;
      const income = parseVal(incomeText);
      const expense = parseVal(expenseText);
      const contribution = parseVal(contributionText);

      expect(Math.abs(contribution - (income - expense))).toBeLessThanOrEqual(1);
    });
  });

  // TC-E2E-005: Supervisor Trace
  test('TC-E2E-005: Supervisor Trace — Supervisor set in Activities appears in both DPR filter and DBS Supervisor tab', async ({
    projectDprPage,
    projectDbsPage,
  }) => {
    const { primary } = getEnvData(actData.supervisors);

    await test.step('Step 1: Navigate to DPR tab, open dialog and verify supervisor is available', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
      await projectDprPage.clickAddDpr();
      await projectDprPage.verifyElementVisible(projectDprPage.supervisorSearchButton);
      await projectDprPage.click(projectDprPage.supervisorSearchButton);
      await expect(
        projectDprPage.page.getByText(primary, { exact: false }),
      ).toBeVisible({ timeout: 5000 });
      await projectDprPage.cancelDprDialog();
    });

    await test.step('Step 2: Navigate to DBS Supervisor tab and verify same supervisor is listed', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorSearchButton);
      await projectDbsPage.click(projectDbsPage.supervisorSearchButton);
      await expect(
        projectDbsPage.page.getByText(primary, { exact: false }),
      ).toBeVisible({ timeout: 5000 });
    });
  });

  // TC-E2E-007: Period Rollup
  test('TC-E2E-007: Period Rollup — Week period Total Expense should be visible after switching from Day', async ({
    projectDbsPage,
  }) => {
    await test.step('Step 1: Navigate to DBS PM tab — Day period, Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Step 2: Read Day period Total Expense', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
    });

    await test.step('Step 3: Switch to Week period', async () => {
      await projectDbsPage.selectPeriod('Week');
    });

    await test.step('Step 4: Verify Total Expense is still shown in Week view', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
    });
  });

  // TC-E2E-008: Activity Progress via Resource Demand
  test('TC-E2E-008: Activity Progress — Activity detail page Resource Demand section is visible after DPR submitted', async ({
    projectActivitiesPage,
  }) => {
    await test.step('Step 1: Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Step 2: Open first activity detail page', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Step 3: Verify Activity detail page sections are present', async () => {
      await projectActivitiesPage.verifyActivityDetailPage();
    });

    await test.step('Step 4: Verify Resource Demand section is visible (DPR data feeds this section)', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.resourceDemandSection);
    });
  });

  // TC-E2E-006: BOQ Calculation Chain — navigate through BOQ to DBS
  test('TC-E2E-006: BOQ Calculation Chain — BOQ tab visible, then DBS shows income for the project', async ({
    projectBoqPage,
    projectDbsPage,
  }) => {
    await test.step('Step 1: Navigate to BOQ tab and verify BOQ items exist', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
      await projectBoqPage.verifyBoqPageElements();
      const count = await projectBoqPage.getBoqRowCount();
      expect(count).toBeGreaterThan(0);
    });

    await test.step('Step 2: Verify Grand Total row is visible (sum of all BOQ amounts)', async () => {
      await expect(projectBoqPage.grandTotalRow).toBeVisible();
    });

    await test.step('Step 3: Navigate to DBS PM tab for DPR date and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Step 4: Verify % Achieved is a valid percentage (work done ÷ BOQ total)', async () => {
      const pct = await projectDbsPage.getPctAchieved();
      expect(pct.trim()).toMatch(/^[\d.,]+\s*%?$/);
    });

    await test.step('Step 5: Verify Total BOQ Value is non-zero', async () => {
      const boq = await projectDbsPage.getTotalBoqValue();
      expect(boq.trim()).not.toBe('0');
      expect(boq.trim()).not.toBe('—');
    });
  });
});
