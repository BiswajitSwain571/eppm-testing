import { test, expect } from '../../Fixtures/Plan/project-capacity-util.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import cuData from '../../Test-data/Plan/capacity-util.data.json';

const { projectId: PROJECT_ID } = getEnvData(cuData.page);

test.describe('Plan — Project Capacity Utilization Tab', () => {
  test('Capacity Util: navigation, elements, tip banner, filters, color legend, empty states', async ({ projectCapacityUtilPage, page }) => {
    Logger.testStart('Project Capacity Utilization Tab Test');

    // ── TC001: Navigate to Capacity Utilization tab and verify URL ───────────
    await test.step('TC001: Navigate to Capacity Utilization tab and verify URL contains /capacity-utilization', async () => {
      await projectCapacityUtilPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/capacity-utilization/);
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link and Capacity Utilization label', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.breadcrumbProjects);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.breadcrumbCapacityUtil);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Capacity Utilization" is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.tipBanner);
    });

    // ── TC004: Page heading ──────────────────────────────────────────────────
    await test.step('TC004: Verify "Capacity Utilization" h1 heading is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.capacityUtilHeading);
    });

    // ── TC005: Toolbar buttons ───────────────────────────────────────────────
    await test.step('TC005: Verify Export CSV button and Record Daily Output link are visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.exportCsvButton);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.recordDailyOutputLink);
    });

    // ── TC006: Info message ──────────────────────────────────────────────────
    await test.step('TC006: Verify info paragraph "This view is computed from Daily Outputs" is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.infoMessage);
    });

    // ── TC007: Date range inputs ─────────────────────────────────────────────
    await test.step('TC007: Verify From and To date inputs are visible and contain a YYYY-MM-DD value', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.fromDateInput);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.toDateInput);
      const fromValue = await projectCapacityUtilPage.fromDateInput.inputValue();
      const toValue   = await projectCapacityUtilPage.toDateInput.inputValue();
      expect(fromValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(toValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    // ── TC008: Group By and Norm Type comboboxes ─────────────────────────────
    await test.step('TC008: Verify Group By combobox (Resource Type / Specific Resource) and Norm Type combobox are visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.groupBySelect);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.normTypeSelect);
    });

    // ── TC009: Supervisor combobox ───────────────────────────────────────────
    await test.step('TC009: Verify Supervisor combobox is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.supervisorSelect);
    });

    // ── TC010: Work days spinbutton and Compare button ───────────────────────
    await test.step('TC010: Verify Work days spinbutton (default 26) and Compare button are visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.workDaysInput);
      const workDaysValue = await projectCapacityUtilPage.workDaysInput.inputValue();
      expect(workDaysValue).toBe('26');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.compareButton);
    });

    // ── TC011: Color band legend ─────────────────────────────────────────────
    await test.step('TC011: Verify "Efficiency % color bands" legend is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.colorBandLegend);
    });

    // ── TC012: Manpower empty state ──────────────────────────────────────────
    await test.step('TC012: Verify "No manpower utilization data in this date range." empty state is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerEmptyState);
    });

    // ── TC013: Equipment empty state ─────────────────────────────────────────
    await test.step('TC013: Verify "No equipment utilization data in this date range." empty state is visible', async () => {
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentEmptyState);
    });

    Logger.testEnd('Project Capacity Utilization Tab Test', 'COMPLETED');
  });
});