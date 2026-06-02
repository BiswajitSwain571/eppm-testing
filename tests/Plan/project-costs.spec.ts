import { test, expect } from '../../Fixtures/Plan/project-costs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import costsData from '../../Test-data/Plan/costs.data.json';

const { projectId: PROJECT_ID }   = getEnvData(costsData.page);
const { headers: PERIOD_HEADERS } = getEnvData(costsData.periodTable);
const { options: FORECAST_OPTS }  = getEnvData(costsData.forecastOptions);

test.describe('Plan — Project Costs Tab', () => {
  test('Costs: navigation, elements, tip banner, KPI cards, S-Curve, period breakdown', async ({ projectCostsPage, page }) => {
    Logger.testStart('Project Costs Tab Test');

    // ── TC001: Navigate to Costs tab and verify URL ──────────────────────────
    await test.step('TC001: Navigate to Costs tab and verify URL contains ?tab=costs', async () => {
      await projectCostsPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\?tab=costs/);
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link and Costs label', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.breadcrumbProjects);
      await projectCostsPage.verifyElementVisible(projectCostsPage.breadcrumbCosts);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Cost Tracking" is visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.tipBanner);
    });

    // ── TC004: KPI cards — BAC ───────────────────────────────────────────────
    await test.step('TC004: Verify "Budget at Completion (BAC)" KPI card is visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.bacCard);
    });

    // ── TC005: KPI cards — Budget / Actual / Remaining / At Completion ───────
    await test.step('TC005: Verify Total Budget, Total Actual, Total Remaining and At Completion KPI cards are visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.totalBudgetCard);
      await projectCostsPage.verifyElementVisible(projectCostsPage.totalActualCard);
      await projectCostsPage.verifyElementVisible(projectCostsPage.totalRemainingCard);
      await projectCostsPage.verifyElementVisible(projectCostsPage.atCompletionCard);
    });

    // ── TC006: KPI cards — Cost Variance and CPI ─────────────────────────────
    await test.step('TC006: Verify Cost Variance (CV) and CPI KPI cards are visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.costVarianceCard);
      await projectCostsPage.verifyElementVisible(projectCostsPage.cpiCard);
    });

    // ── TC007: Cash Flow S-Curve heading ─────────────────────────────────────
    await test.step('TC007: Verify "Cash Flow S-Curve" heading is visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.sCurveHeading);
    });

    // ── TC008: Forecast method combobox ──────────────────────────────────────
    await test.step('TC008: Verify Forecast Method combobox is visible and contains Linear, CPI-Based, SPI×CPI Composite options', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.forecastMethodSelect);
      const options = await projectCostsPage.forecastMethodSelect.locator('option').allTextContents();
      for (const opt of FORECAST_OPTS) {
        expect(options).toContain(opt);
      }
    });

    // ── TC009: S-Curve chart legend ───────────────────────────────────────────
    await test.step('TC009: Verify S-Curve chart legend (Actual, Forecast, Planned) is visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.sCurveLegend);
    });

    // ── TC010: Period Cost Breakdown heading ──────────────────────────────────
    await test.step('TC010: Verify "Period Cost Breakdown" heading is visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.periodCostBreakdownHeading);
    });

    // ── TC011: Period Cost Breakdown table headers ────────────────────────────
    await test.step('TC011: Verify Period Cost Breakdown table is visible with all 6 column headers', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.periodCostTable);
      await projectCostsPage.verifyPeriodTableHeaders(PERIOD_HEADERS);
    });

    // ── TC012: Period Cost Breakdown table has data rows ──────────────────────
    await test.step('TC012: Verify Period Cost Breakdown table has at least one data row', async () => {
      const rowCount = await projectCostsPage.periodCostTable.locator('tbody tr').count();
      expect(rowCount).toBeGreaterThan(0);
    });

    Logger.testEnd('Project Costs Tab Test', 'COMPLETED');
  });
});