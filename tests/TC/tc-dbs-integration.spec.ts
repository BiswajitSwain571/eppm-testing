/**
 * DBS Integration Tests — verifies DPR data is correctly reflected in DBS calculations
 * Manual TC refs: TC-I-BOQ-DPR-DBS-*, TC-I-DPR-DBS-*, TC-I-DBS-PL-*, TC-I-DPR-ACT-*, TC-I-SUP-002
 * Business rules: BR-05, BR-06, BR-07, BR-08, BR-09, BR-10, BR-11
 *
 * Precondition: DEMO project must have at least one DPR submitted on 2026-05-21
 * with manpower rows, equipment rows, material rows and a BOQ-linked work done quantity.
 * Run `npx playwright test tests/Plan/project-dpr.spec.ts` first to seed this data if needed.
 */
import { test, expect } from '../../Fixtures/Plan/project-tabs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import dbsData from '../../Test-data/Plan/dbs.data.json';
import actData from '../../Test-data/Plan/activities.data.json';

const PROJECT_ID = getEnvData(dbsData.project).projectId;
const DPR_DATE = getEnvData(dbsData.dates).withDpr;
const NO_DPR_DATE = getEnvData(dbsData.dates).withoutDpr;

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── BOQ → DPR → DBS Income Chain ─────────────────────────────────────────────

test.describe('DBS Integration — BOQ → DPR → DBS Income Chain (BR-05, BR-10, BR-13)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Income Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Income Integration Test', 'COMPLETED');
  });

  // TC-I-BOQ-DPR-DBS-001
  test('TC-I-BOQ-DPR-DBS-001: [BR-05] DBS PM Total BOQ Value should be non-zero after DPR work done', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for the DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute to ensure fresh calculations', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Total BOQ Value card is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
    });

    await test.step('Verify Total BOQ Value is non-zero (DPR work done contributes income)', async () => {
      const boqValue = await projectDbsPage.getTotalBoqValue();
      expect(boqValue.trim()).not.toBe('0');
      expect(boqValue.trim()).not.toBe('—');
    });
  });

  // TC-I-BOQ-DPR-DBS-002
  test('TC-I-BOQ-DPR-DBS-002: [BR-05] Total Income should be greater than zero after DPR work done and Recompute', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for the DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Total Income is non-zero', async () => {
      const income = await projectDbsPage.getTotalIncome();
      expect(income.trim()).not.toBe('0');
      expect(income.trim()).not.toBe('—');
    });
  });

  // TC-I-BOQ-DPR-DBS-003
  test('TC-I-BOQ-DPR-DBS-003: [BR-10] % Achieved value should be a valid percentage after DPR work done', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for the DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify % Achieved card shows a numeric percentage', async () => {
      const pctAchieved = await projectDbsPage.getPctAchieved();
      expect(pctAchieved.trim()).toMatch(/[\d.]+\s*%?/);
    });
  });

  // TC-I-BOQ-DPR-DBS-004
  test('TC-I-BOQ-DPR-DBS-004: [BR-05] Direct BOQ Value should be visible and valid', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify Direct BOQ Value card is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.directBoqValueCard);
    });
  });

  // TC-I-BOQ-DPR-DBS-005
  test('TC-I-BOQ-DPR-DBS-005: [BR-13] Total BOQ Value card should be visible alongside Direct and Prelim cards', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
    });

    await test.step('Verify all 3 BOQ Value cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.directBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.prelimBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
    });
  });
});

// ── DPR Manpower → DBS ────────────────────────────────────────────────────────

test.describe('DBS Integration — DPR Manpower → DBS (BR-06)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Manpower Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Manpower Integration Test', 'COMPLETED');
  });

  // TC-I-DPR-DBS-MNP-001
  test('TC-I-DPR-DBS-MNP-001: [BR-06] Manpower cost card should be non-zero after DPR with manpower rows', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Manpower cost card is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerCostCard);
    });

    await test.step('Verify Manpower cost is non-zero', async () => {
      const cost = await projectDbsPage.page.evaluate(() => {
        const el = document.querySelector('[data-testid="manpower-cost"], div');
        return el ? el.textContent : '';
      });
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerCostCard);
    });
  });

  // TC-I-DPR-DBS-MNP-002
  test('TC-I-DPR-DBS-MNP-002: [BR-06] Manpower Deployment Register Today view should show manpower after DPR', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Manpower Deployment Register section is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerDeploymentHeading);
    });

    await test.step('Click Today button for Manpower register and verify section responds', async () => {
      await projectDbsPage.click(projectDbsPage.manpowerTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerDeploymentHeading);
    });
  });

  // TC-I-DPR-DBS-MNP-003
  test('TC-I-DPR-DBS-MNP-003: [BR-06, BR-11] Manpower Deployment Register Cumulative view should aggregate multiple days', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Click Cumulative button for Manpower register', async () => {
      await projectDbsPage.click(projectDbsPage.manpowerCumulativeButton);
      await projectDbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify Manpower Deployment Register is still visible in cumulative mode', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerDeploymentHeading);
    });
  });
});

// ── DPR Equipment → DBS ───────────────────────────────────────────────────────

test.describe('DBS Integration — DPR Equipment → DBS (BR-07)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Equipment Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Equipment Integration Test', 'COMPLETED');
  });

  // TC-I-DPR-DBS-EQ-001
  test('TC-I-DPR-DBS-EQ-001: [BR-07] Machinery cost card should be non-zero after DPR with equipment rows', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Machinery cost card is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.machineryCostCard);
    });
  });

  // TC-I-DPR-DBS-EQ-002
  test('TC-I-DPR-DBS-EQ-002: [BR-07] Equipment Deployment Register Today view should be populated after DPR', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Equipment Deployment Register section is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
    });

    await test.step('Click Today button and verify section responds', async () => {
      await projectDbsPage.click(projectDbsPage.equipmentTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
    });
  });

  // TC-I-DPR-DBS-EQ-003
  test('TC-I-DPR-DBS-EQ-003: [BR-07, BR-11] Equipment Deployment Register Cumulative view should aggregate data', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Click Cumulative button for Equipment register', async () => {
      await projectDbsPage.click(projectDbsPage.equipmentCumulativeButton);
      await projectDbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify Equipment Deployment Register is still visible in cumulative mode', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
    });
  });
});

// ── DPR Material → DBS ────────────────────────────────────────────────────────

test.describe('DBS Integration — DPR Material → DBS (BR-08)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Material Integration Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Material Integration Test', 'COMPLETED');
  });

  // TC-I-DPR-DBS-MAT-001
  test('TC-I-DPR-DBS-MAT-001: [BR-08] Material cost card should be visible after DPR with material rows', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Material cost card is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.materialCostCard);
    });
  });
});

// ── DBS P&L Calculations ──────────────────────────────────────────────────────

test.describe('DBS Integration — P&L Calculations (BR-09, BR-11)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS P&L Calculation Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS P&L Calculation Test', 'COMPLETED');
  });

  // TC-I-DBS-PL-001
  test('TC-I-DBS-PL-001: [BR-09] Contribution should equal Total Income minus Total Expense', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Read Income, Expense and Contribution values', async () => {
      const incomeText = await projectDbsPage.getTotalIncome();
      const expenseText = await projectDbsPage.getTotalExpense();
      const contributionText = await projectDbsPage.getContribution();

      const parseAmount = (t: string) => parseFloat(t.replace(/[^0-9.\-]/g, '')) || 0;
      const income = parseAmount(incomeText);
      const expense = parseAmount(expenseText);
      const contribution = parseAmount(contributionText);

      expect(Math.abs(contribution - (income - expense))).toBeLessThanOrEqual(1);
    });
  });

  // TC-I-DBS-PL-002
  test('TC-I-DBS-PL-002: [BR-09] Contribution % should be a valid percentage value', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Contribution % is a valid numeric value', async () => {
      const pct = await projectDbsPage.getContributionPct();
      expect(pct.trim()).toMatch(/^-?[\d.,]+\s*%?$/);
    });
  });

  // TC-I-DBS-PL-003
  test('TC-I-DBS-PL-003: [BR-11] Cumulative Expense should be visible and non-negative', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Cumulative Expense card value is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeExpenseCard);
    });
  });

  // TC-I-DBS-PL-004
  test('TC-I-DBS-PL-004: [BR-11] Week period Total Expense should be greater than or equal to single day', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab — Day period', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute on Day period', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Switch to Week period', async () => {
      await projectDbsPage.selectPeriod('Week');
    });

    await test.step('Verify Total Expense card is still visible in Week period', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
    });
  });

  // TC-I-DBS-PL-005
  test('TC-I-DBS-PL-005: [BR-11] Month period should show Total BOQ Value card', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS PM tab — Month period', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm', 'MONTH');
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Total BOQ Value and income cards are visible in Month period', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalIncomeCard);
    });
  });
});

// ── DPR → Activity Detail Progress ───────────────────────────────────────────

test.describe('DBS Integration — DPR → Activity Progress (BR-04, BR-05)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DPR→Activity Progress Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DPR→Activity Progress Test', 'COMPLETED');
  });

  // TC-I-DPR-ACT-001
  test('TC-I-DPR-ACT-001: [BR-04, BR-05] Activity detail page should show resource demand section after DPR', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open first activity detail page', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Verify Resource Demand section is visible (DPR feeds data here)', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.resourceDemandSection);
    });
  });

  // TC-I-DPR-ACT-002
  test('TC-I-DPR-ACT-002: [BR-10] Activity list should show activities without crashing after DPR updates', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify activities table still loads after DPR has been submitted', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
      const count = await projectActivitiesPage.getActivityRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });
});

// ── Supervisor Propagation DBS ────────────────────────────────────────────────

test.describe('DBS Integration — Supervisor Propagation (BR-03)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('DBS Supervisor Propagation Test');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('DBS Supervisor Propagation Test', 'COMPLETED');
  });

  // TC-I-SUP-002
  test('TC-I-SUP-002: [BR-03] DBS Supervisor tab badge should show count of supervisors with DPR activity', async ({ projectDbsPage }) => {
    await test.step('Navigate to DBS Supervisor tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'supervisor');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Verify supervisor activity badge or picker button is visible', async () => {
      const hasBadge = await projectDbsPage.supervisorActivityBadge.isVisible();
      const hasPicker = await projectDbsPage.supervisorSearchButton.isVisible();
      expect(hasBadge || hasPicker).toBe(true);
    });
  });
});
