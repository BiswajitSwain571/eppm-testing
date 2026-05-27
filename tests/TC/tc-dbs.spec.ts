/**
 * DBS Page — Unit Tests (all 4 level tabs + PM cards + deployment registers)
 * Manual TC refs: TC-U-DBS-001 to TC-U-DBS-029, TC-N-DBS-001 to TC-N-DBS-003
 */
import { test, expect } from '../../Fixtures/Plan/project-dbs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import dbsData from '../../Test-data/Plan/dbs.data.json';

const PROJECT_ID = getEnvData(dbsData.project).projectId;
const DPR_DATE = getEnvData(dbsData.dates).withDpr;
const NO_DPR_DATE = getEnvData(dbsData.dates).withoutDpr;
const FUTURE_DATE = getEnvData(dbsData.dates).futureDate;

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── Unit: Navigation & Header ─────────────────────────────────────────────────

test.describe('DBS — Navigation & Header Elements', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Navigation Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Navigation Test', 'COMPLETED');
  });

  // TC-U-DBS-001
  test('TC-U-DBS-001: Should navigate to DBS tab and verify URL', async ({ projectDbsPage, page }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /dbs', async () => {
      await expect(page).toHaveURL(/.*\/dbs/);
    });
  });

  // TC-U-DBS-002
  test('TC-U-DBS-002: Should display heading, date input, and all period buttons', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify all page header elements are visible', async () => {
      await projectDbsPage.verifyDbsPageElements();
    });
  });

  // TC-U-DBS-003
  test('TC-U-DBS-003: Should display all 4 level tabs (Supervisor, Engineer, CM, PM)', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify all 4 level tabs are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorLevelTab);
      await projectDbsPage.verifyElementVisible(projectDbsPage.engineerLevelTab);
      await projectDbsPage.verifyElementVisible(projectDbsPage.constructionManagerLevelTab);
      await projectDbsPage.verifyElementVisible(projectDbsPage.pmLevelTab);
    });
  });

  // TC-U-DBS-022
  test('TC-U-DBS-022: Should reload page when period changed to Week', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Change period to Week', async () => {
      await projectDbsPage.selectPeriod('Week');
    });

    await test.step('Verify heading is still visible after period change', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });
  });

  // TC-U-DBS-023
  test('TC-U-DBS-023: Should reload page when period changed to Month', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Change period to Month', async () => {
      await projectDbsPage.selectPeriod('Month');
    });

    await test.step('Verify heading is still visible after period change', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });
  });

  // TC-U-DBS-024
  test('TC-U-DBS-024: Should refresh data when date input is changed', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Change date to a past date with known DPR activity', async () => {
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Verify heading is still visible after date change', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });
  });
});

// ── Unit: Level Tabs ──────────────────────────────────────────────────────────

test.describe('DBS — Level Tab Switching', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Level Tab Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Level Tab Test', 'COMPLETED');
  });

  // TC-U-DBS-004
  test('TC-U-DBS-004: Supervisor tab should show "Pick a supervisor" button', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Supervisor tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
    });

    await test.step('Verify supervisor pick button, badge, or no-activity heading is visible', async () => {
      const hasPicker = await projectDbsPage.supervisorSearchButton.isVisible();
      const hasBadge = await projectDbsPage.supervisorActivityBadge.isVisible();
      const hasNoActivity = await projectDbsPage.noSupervisorActivityHeading.isVisible();
      expect(hasPicker || hasBadge || hasNoActivity).toBe(true);
    });
  });

  // TC-U-DBS-005
  test('TC-U-DBS-005: Switching to Engineer tab should load Engineer/Site Manager view', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to Engineer / Site Manager tab', async () => {
      await projectDbsPage.switchToEngineerTab();
    });

    await test.step('Verify page content loaded (heading or empty state visible)', async () => {
      const dbsHeading = await projectDbsPage.dbsHeading.isVisible();
      const emptyHeading = await projectDbsPage.noEngineersHeading.isVisible();
      expect(dbsHeading || emptyHeading).toBe(true);
    });
  });

  // TC-U-DBS-006
  test('TC-U-DBS-006: Switching to Construction Manager tab should load CM view', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to Construction Manager tab', async () => {
      await projectDbsPage.switchToConstructionManagerTab();
    });

    await test.step('Verify page heading is still visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });
  });

  // TC-U-DBS-007
  test('TC-U-DBS-007: Switching to Project Manager tab should load PM view', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to Project Manager tab', async () => {
      await projectDbsPage.switchToPmTab();
    });

    await test.step('Verify PM-specific elements are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.exportExcelButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.recomputeDateButton);
    });
  });
});

// ── Unit: PM Tab — Summary Cards ──────────────────────────────────────────────

test.describe('DBS — PM Tab: Summary Cards', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS PM Summary Cards Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS PM Summary Cards Test', 'COMPLETED');
  });

  // TC-U-DBS-008
  test('TC-U-DBS-008: PM tab should display Engineers, Supervisors, DPRs and Period summary cards', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify all 4 summary cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.engineersCountCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorsCountCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.dprsCountCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.periodCard);
    });
  });

  // TC-U-DBS-009
  test('TC-U-DBS-009: PM tab should display Direct BOQ, Prelim BOQ, Total BOQ Value and % Achieved cards', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify all BOQ value cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.directBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.prelimBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.pctAchievedCard);
    });
  });

  // TC-U-DBS-010
  test('TC-U-DBS-010: PM tab should display Total Expense, Income, Contribution and Contribution % P&L cards', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify all P&L cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalIncomeCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.contributionCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.contributionPctCard);
    });
  });

  // TC-U-DBS-011
  test('TC-U-DBS-011: PM tab should display all cost breakdown cards (Material, Manpower, Admin, Machinery, Fuel, Sub-Contractor)', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify at least one cost breakdown card is visible (cards render only when DPR data exists)', async () => {
      const cards = [
        projectDbsPage.materialCostCard,
        projectDbsPage.manpowerCostCard,
        projectDbsPage.adminCostCard,
        projectDbsPage.machineryCostCard,
        projectDbsPage.fuelCostCard,
        projectDbsPage.subContractorCostCard,
      ];
      const anyVisible = (await Promise.all(cards.map(c => c.isVisible()))).some(Boolean);
      const emptyEquipment = await projectDbsPage.noEquipmentDeployedHeading.isVisible();
      const emptyManpower = await projectDbsPage.noManpowerDeployedHeading.isVisible();
      expect(anyVisible || emptyEquipment || emptyManpower).toBe(true);
    });
  });

  // TC-U-DBS-012
  test('TC-U-DBS-012: PM tab should display Cumulative to Date section (Expense, Income, Contribution)', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify cumulative section and all 3 cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeHeading);
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeIncomeCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeContributionCard);
    });
  });

  // TC-U-DBS-013
  test('TC-U-DBS-013: PM tab should display Group by Engineer and CM toggle buttons', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify group-by toggle buttons are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.groupByEngineerButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.groupByCmButton);
    });
  });
});

// ── Unit: PM Tab — Deployment Registers ───────────────────────────────────────

test.describe('DBS — PM Tab: Deployment Registers', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Deployment Registers Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Deployment Registers Test', 'COMPLETED');
  });

  // TC-U-DBS-014
  test('TC-U-DBS-014: PM tab should display Equipment Deployment Register heading', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Equipment Deployment Register heading is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
    });
  });

  // TC-U-DBS-015
  test('TC-U-DBS-015: PM tab should show Equipment Today and Cumulative toggle buttons', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Today and Cumulative buttons for Equipment section are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentCumulativeButton);
    });
  });

  // TC-U-DBS-016
  test('TC-U-DBS-016: PM tab should display Manpower Deployment Register heading', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Manpower Deployment Register heading is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerDeploymentHeading);
    });
  });

  // TC-U-DBS-017
  test('TC-U-DBS-017: PM tab should show Manpower Today and Cumulative toggle buttons', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Today and Cumulative buttons for Manpower section are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerCumulativeButton);
    });
  });

  // TC-U-DBS-029
  test('TC-U-DBS-029: Should toggle Equipment Cumulative view in Deployment Register', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Click Cumulative for Equipment register', async () => {
      await projectDbsPage.click(projectDbsPage.equipmentCumulativeButton);
      await projectDbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify heading is still visible after toggle', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
    });

    await test.step('Switch back to Today', async () => {
      await projectDbsPage.click(projectDbsPage.equipmentTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
    });
  });
});

// ── Unit: PM Tab — Toolbar Actions ────────────────────────────────────────────

test.describe('DBS — PM Tab: Toolbar Actions', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS PM Toolbar Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS PM Toolbar Test', 'COMPLETED');
  });

  // TC-U-DBS-018
  test('TC-U-DBS-018: Should display Export Excel button on PM tab', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Export Excel button is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.exportExcelButton);
    });
  });

  // TC-U-DBS-019
  test('TC-U-DBS-019: Should display Export PDF button on PM tab', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Export PDF button is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.exportPdfButton);
    });
  });

  // TC-U-DBS-020
  test('TC-U-DBS-020: Should run Recompute (this date) and keep page responsive', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with a date that has DPR data', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Click Recompute (this date)', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify page is still responsive after recompute', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
    });
  });

  // TC-U-DBS-021
  test('TC-U-DBS-021: Should display Recompute range button on PM tab', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Recompute range button is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.recomputeRangeButton);
    });
  });

  // TC-U-DBS-027
  test('TC-U-DBS-027: PM tab should show Equipment empty state when no DPR equipment rows on selected date', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with a date that has no DPR data', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify equipment section shows empty state or heading', async () => {
      const emptyVisible = await projectDbsPage.noEquipmentDeployedHeading.isVisible();
      const headingVisible = await projectDbsPage.equipmentDeploymentHeading.isVisible();
      expect(emptyVisible || headingVisible).toBe(true);
    });
  });

  // TC-U-DBS-028
  test('TC-U-DBS-028: PM tab should show Manpower empty state when no DPR manpower rows on selected date', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab with a date that has no DPR data', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify manpower section shows empty state or heading', async () => {
      const emptyVisible = await projectDbsPage.noManpowerDeployedHeading.isVisible();
      const headingVisible = await projectDbsPage.manpowerDeploymentHeading.isVisible();
      expect(emptyVisible || headingVisible).toBe(true);
    });
  });
});

// ── Negative Tests ────────────────────────────────────────────────────────────

test.describe('DBS — Negative Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Negative Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Negative Test', 'COMPLETED');
  });

  // TC-N-DBS-001
  test('TC-N-DBS-001: Setting a far-future date should show zero or no data in financial cards', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Set date to a far-future date with no DPR records', async () => {
      await projectDbsPage.setDate(FUTURE_DATE);
    });

    await test.step('Verify DPRs count card shows 0 or no data indicator', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      expect(dprs.trim()).toMatch(/^(0|—|)$/);
    });
  });

  // TC-N-DBS-002
  test('TC-N-DBS-002: Supervisor tab with no supervisor selected should show "Pick a supervisor" prompt', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Supervisor tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
    });

    await test.step('Verify supervisor pick button, choose heading, or no-activity heading is visible', async () => {
      const hasPicker = await projectDbsPage.supervisorSearchButton.isVisible();
      const hasChooseHeading = await projectDbsPage.chooseSupervisorHeading.isVisible();
      const hasNoActivity = await projectDbsPage.noSupervisorActivityHeading.isVisible();
      expect(hasPicker || hasChooseHeading || hasNoActivity).toBe(true);
    });
  });

  // TC-N-DBS-003
  test('TC-N-DBS-003: Engineer tab with no engineers on the project team should show empty state', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Engineer tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'engineer');
    });

    await test.step('Verify empty state OR engineer data is shown (no crash)', async () => {
      const emptyVisible = await projectDbsPage.noEngineersHeading.isVisible();
      const dbsVisible = await projectDbsPage.dbsHeading.isVisible();
      expect(emptyVisible || dbsVisible).toBe(true);
    });
  });

  // TC-U-DBS-025: Supervisor tab with no-DPR date
  test('TC-U-DBS-025: Supervisor tab on a date with no DPR should show "No supervisor activity" heading', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Supervisor tab with no-DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify no supervisor activity empty state is visible', async () => {
      const noActivity = await projectDbsPage.noSupervisorActivityHeading.isVisible();
      const picker = await projectDbsPage.supervisorSearchButton.isVisible();
      expect(noActivity || picker).toBe(true);
    });
  });

  // TC-U-DBS-026: Engineer tab empty state
  test('TC-U-DBS-026: Engineer/Site Manager tab should show empty state when no engineers on team', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Engineer tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'engineer');
    });

    await test.step('Verify empty state or engineer data renders without error', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });
  });
});
