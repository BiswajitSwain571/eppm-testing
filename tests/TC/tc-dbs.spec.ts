import { test, expect } from '../../Fixtures/Plan/project-dbs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import dbsData from '../../Test-data/Plan/dbs.data.json';

const { projectId: PROJECT_ID } = getEnvData(dbsData.page);

test.describe('Plan — Project DBS Tab', () => {
  test('DBS: navigation, elements, tip banner, date, periods, level tabs, PM cards, deployment registers', async ({ projectDbsPage, page }) => {
    Logger.testStart('Project DBS Tab Test');

    // ── TC001: Navigate to DBS tab and verify URL ────────────────────────────
    await test.step('TC001: Navigate to DBS tab and verify URL contains /dbs', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/dbs/);
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link and DBS label', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.breadcrumbProjects);
      await projectDbsPage.verifyElementVisible(projectDbsPage.breadcrumbDbs);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Daily Balance Sheet (DBS)" is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.tipBanner);
    });

    // ── TC004: Page heading ──────────────────────────────────────────────────
    await test.step('TC004: Verify "Daily Balance Sheet" h1 heading is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });

    // ── TC005: Subtitle paragraph ────────────────────────────────────────────
    await test.step('TC005: Verify subtitle paragraph about supervisor → engineer → project rollup is visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsSubtitle);
    });

    // ── TC006: Date input ────────────────────────────────────────────────────
    await test.step('TC006: Verify date input is visible and contains a YYYY-MM-DD value', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dateInput);
      const dateValue = await projectDbsPage.dateInput.inputValue();
      expect(dateValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    // ── TC007: Period buttons ────────────────────────────────────────────────
    await test.step('TC007: Verify Day, Week, and Month period buttons are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.dayPeriodButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.weekPeriodButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.monthPeriodButton);
    });

    // ── TC008: Level tabs ────────────────────────────────────────────────────
    await test.step('TC008: Verify all 4 level tabs (Supervisor, Engineer/Site Manager, Construction Manager, Project Manager) are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorLevelTab);
      await projectDbsPage.verifyElementVisible(projectDbsPage.engineerLevelTab);
      await projectDbsPage.verifyElementVisible(projectDbsPage.constructionManagerLevelTab);
      await projectDbsPage.verifyElementVisible(projectDbsPage.pmLevelTab);
    });

    // ── TC009: Supervisor tab empty state ────────────────────────────────────
    await test.step('TC009: Verify Supervisor tab shows "Pick a supervisor" or "No supervisor activity" state', async () => {
      const hasPicker    = await projectDbsPage.supervisorSearchButton.isVisible();
      const hasNoActivity = await projectDbsPage.noSupervisorActivityHeading.isVisible();
      expect(hasPicker || hasNoActivity).toBe(true);
    });

    // ── TC010: Engineer tab ──────────────────────────────────────────────────
    await test.step('TC010: Switch to Engineer/Site Manager tab and verify heading remains visible', async () => {
      await projectDbsPage.switchToEngineerTab();
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });

    // ── TC011: Construction Manager tab ─────────────────────────────────────
    await test.step('TC011: Switch to Construction Manager tab and verify heading remains visible', async () => {
      await projectDbsPage.switchToConstructionManagerTab();
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });

    // ── TC012: PM tab — toolbar ──────────────────────────────────────────────
    await test.step('TC012: Switch to Project Manager tab and verify Export Excel, Export PDF, Recompute (this date) and Recompute range buttons are visible', async () => {
      await projectDbsPage.switchToPmTab();
      await projectDbsPage.verifyElementVisible(projectDbsPage.exportExcelButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.exportPdfButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.recomputeDateButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.recomputeRangeButton);
    });

    // ── TC013: PM summary cards ──────────────────────────────────────────────
    await test.step('TC013: Verify Engineers, Supervisors, DPRs and Period summary cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.engineersCountCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.supervisorsCountCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.dprsCountCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.periodCard);
    });

    // ── TC014: PM BOQ value cards ────────────────────────────────────────────
    await test.step('TC014: Verify Direct BOQ Value, Prelim BOQ Value, Total BOQ Value and % Achieved cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.directBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.prelimBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.pctAchievedCard);
    });

    // ── TC015: PM P&L cards ──────────────────────────────────────────────────
    await test.step('TC015: Verify Total Expense, Total Income, Contribution and Contribution % P&L cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalIncomeCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.contributionCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.contributionPctCard);
    });

    // ── TC016: PM cumulative section ─────────────────────────────────────────
    await test.step('TC016: Verify "Cumulative to date" heading and Cumulative Expense, Income, Contribution cards are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeHeading);
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeIncomeCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.cumulativeContributionCard);
    });

    // ── TC017: PM group-by toggle ────────────────────────────────────────────
    await test.step('TC017: Verify Group by Engineer and CM toggle buttons are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.groupByEngineerButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.groupByCmButton);
    });

    // ── TC018: Equipment Deployment Register ─────────────────────────────────
    await test.step('TC018: Verify Equipment Deployment Register heading and Today/Cumulative toggle buttons are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentDeploymentHeading);
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.equipmentCumulativeButton);
    });

    // ── TC019: Manpower Deployment Register ─────────────────────────────────
    await test.step('TC019: Verify Manpower Deployment Register heading and Today/Cumulative toggle buttons are visible', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerDeploymentHeading);
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerTodayButton);
      await projectDbsPage.verifyElementVisible(projectDbsPage.manpowerCumulativeButton);
    });

    Logger.testEnd('Project DBS Tab Test', 'COMPLETED');
  });
});