import { test, expect } from '../../Fixtures/Plan/project-dpr.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import dprData from '../../Test-data/Plan/dpr.data.json';

const { projectId: PROJECT_ID } = getEnvData(dprData.page);

test.describe('Plan — Project DPR Tab', () => {
  test('DPR: navigation, elements, tip banner, date filter, Add DPR dialog', async ({ projectDprPage, page }) => {
    Logger.testStart('Project DPR Tab Test');

    // ── TC001: Navigate to DPR tab and verify URL ────────────────────────────
    await test.step('TC001: Navigate to DPR tab and verify URL contains /dpr', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/dpr/);
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link and DPR label', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.breadcrumbProjects);
      await projectDprPage.verifyElementVisible(projectDprPage.breadcrumbDpr);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Daily Progress Report" is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.tipBanner);
    });

    // ── TC004: Page heading ──────────────────────────────────────────────────
    await test.step('TC004: Verify "Daily Progress Report" h1 heading is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dprHeading);
    });

    // ── TC005: Toolbar controls ──────────────────────────────────────────────
    await test.step('TC005: Verify Add DPR button, From/To date inputs, and Refresh button are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.addDprButton);
      await projectDprPage.verifyElementVisible(projectDprPage.fromDateInput);
      await projectDprPage.verifyElementVisible(projectDprPage.toDateInput);
      await projectDprPage.verifyElementVisible(projectDprPage.refreshButton);
    });

    // ── TC006: Empty state ───────────────────────────────────────────────────
    await test.step('TC006: Verify empty state message "No daily progress logged in this range" is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.emptyStateMessage);
    });

    // ── TC007: Open Add DPR dialog ───────────────────────────────────────────
    await test.step('TC007: Open Add DPR dialog and verify heading and Close button are visible', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.verifyElementVisible(projectDprPage.dialogHeading);
      await projectDprPage.verifyElementVisible(projectDprPage.dialogCloseButton);
    });

    // ── TC008: Dialog — shift label, Voice fill, Supervisor, Activity pickers ─
    await test.step('TC008: Verify Voice fill button and Supervisor / Activity picker buttons are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.voiceFillButton);
      await projectDprPage.verifyElementVisible(projectDprPage.supervisorSearchButton);
      await projectDprPage.verifyElementVisible(projectDprPage.activitySearchButton);
    });

    // ── TC009: Dialog — Date, Shift ──────────────────────────────────────────
    await test.step('TC009: Verify Date input is pre-populated with YYYY-MM-DD and Shift defaults to Day', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.dprDateInput);
      const dateValue = await projectDprPage.dprDateInput.inputValue();
      expect(dateValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      await projectDprPage.verifyElementVisible(projectDprPage.shiftSelect);
      const shiftValue = await projectDprPage.shiftSelect.inputValue();
      expect(shiftValue.toLowerCase()).toBe('day');
    });

    // ── TC010: Dialog — Contractor, Weather ──────────────────────────────────
    await test.step('TC010: Verify Contractor input and Weather combobox are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.contractorInput);
      await projectDprPage.verifyElementVisible(projectDprPage.weatherSelect);
    });

    // ── TC011: Dialog — Start time, End time ─────────────────────────────────
    await test.step('TC011: Verify Start time and End time inputs are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.startTimeInput);
      await projectDprPage.verifyElementVisible(projectDprPage.endTimeInput);
    });

    // ── TC012: Dialog — BOQ item button ──────────────────────────────────────
    await test.step('TC012: Verify BOQ item button is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.boqItemButton);
    });

    // ── TC013: Dialog — Chainage, Side, Landmark ─────────────────────────────
    await test.step('TC013: Verify Chainage from/to inputs, Side combobox, and Landmark input are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.chainageFromInput);
      await projectDprPage.verifyElementVisible(projectDprPage.chainageToInput);
      await projectDprPage.verifyElementVisible(projectDprPage.sideSelect);
      await projectDprPage.verifyElementVisible(projectDprPage.landmarkInput);
    });

    // ── TC014: Dialog — Workdone Qty, Unit, Remarks ───────────────────────────
    await test.step('TC014: Verify Workdone Quantity spinbutton, Unit combobox, and Remarks input are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.workdoneQuantityInput);
      await projectDprPage.verifyElementVisible(projectDprPage.unitSelect);
      await projectDprPage.verifyElementVisible(projectDprPage.remarksInput);
    });

    // ── TC015: Dialog — Sub-tabs ──────────────────────────────────────────────
    await test.step('TC015: Verify Manpower, Equipment, Material, Sub-Contractor, Issues sub-tab buttons are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.manpowerTabButton);
      await projectDprPage.verifyElementVisible(projectDprPage.equipmentTabButton);
      await projectDprPage.verifyElementVisible(projectDprPage.materialTabButton);
      await projectDprPage.verifyElementVisible(projectDprPage.subContractorTabButton);
      await projectDprPage.verifyElementVisible(projectDprPage.issuesTabButton);
    });

    // ── TC016: Dialog — Safety & Delay, Add photos ────────────────────────────
    await test.step('TC016: Verify Safety & Delay button and Add photos button are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.safetyDelayButton);
      await projectDprPage.verifyElementVisible(projectDprPage.addPhotosButton);
    });

    // ── TC017: Dialog — Summary stats section ─────────────────────────────────
    await test.step('TC017: Verify summary stats section (Day cost) is visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.summarySection);
    });

    // ── TC018: Dialog — Cancel and Save DPR buttons ───────────────────────────
    await test.step('TC018: Verify Cancel and Save DPR buttons are visible', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.cancelDprButton);
      await projectDprPage.verifyElementVisible(projectDprPage.saveDprButton);
    });

    // ── TC019: Dialog — Cancel dismisses it ───────────────────────────────────
    await test.step('TC019: Click Cancel and verify dialog is dismissed', async () => {
      await projectDprPage.cancelDprDialog();
      await expect(projectDprPage.addDprDialog).not.toBeVisible();
    });

    Logger.testEnd('Project DPR Tab Test', 'COMPLETED');
  });
});