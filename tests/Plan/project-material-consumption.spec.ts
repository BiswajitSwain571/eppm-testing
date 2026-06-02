import { test, expect } from '../../Fixtures/Plan/project-material-consumption.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import mcData from '../../Test-data/Plan/material-consumption.data.json';

const { projectId: PROJECT_ID }  = getEnvData(mcData.page);
const { headers: TABLE_HEADERS } = getEnvData(mcData.tableHeaders);

test.describe('Plan — Project Material Consumption', () => {
  test('Material Consumption: navigation, elements, tip banner, filters, table, Add Entry form', async ({ projectMaterialConsumptionPage, page }) => {
    Logger.testStart('Project Material Consumption Test');

    // ── TC001: Navigate and verify URL ───────────────────────────────────────
    await test.step('TC001: Navigate to Material Consumption page and verify URL contains /material-consumption', async () => {
      await projectMaterialConsumptionPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/material-consumption/);
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link and Material Consumption label', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.breadcrumbProjects);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.breadcrumbMaterialConsumption);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Material Consumption" is visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.tipBanner);
    });

    // ── TC004: Page heading ──────────────────────────────────────────────────
    await test.step('TC004: Verify "Material Consumption" h1 heading is visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.materialConsumptionHeading);
    });

    // ── TC005: Date range filters ────────────────────────────────────────────
    await test.step('TC005: Verify From and To date inputs are visible and contain YYYY-MM-DD values', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.fromDateInput);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.toDateInput);
      const fromValue = await projectMaterialConsumptionPage.fromDateInput.inputValue();
      const toValue   = await projectMaterialConsumptionPage.toDateInput.inputValue();
      expect(fromValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(toValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    // ── TC006: Entered by role combobox ──────────────────────────────────────
    await test.step('TC006: Verify "Entered by role" combobox is visible and defaults to "All roles"', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.enteredByRoleSelect);
      const value = await projectMaterialConsumptionPage.enteredByRoleSelect.inputValue();
      expect(value).toMatch(/all|All/i);
    });

    // ── TC007: Issued by user button and Apply ───────────────────────────────
    await test.step('TC007: Verify "All issuers" button and Apply button are visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.issuedByUserButton);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.applyButton);
    });

    // ── TC008: Add Entry button ──────────────────────────────────────────────
    await test.step('TC008: Verify Add Entry button is visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.addEntryButton);
    });

    // ── TC009: Search input ──────────────────────────────────────────────────
    await test.step('TC009: Verify Search input is visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.searchInput);
    });

    // ── TC010: Table visible with correct headers ────────────────────────────
    await test.step('TC010: Verify entries table is visible with all 13 column headers', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.entriesTable);
      await projectMaterialConsumptionPage.verifyTableHeaders(TABLE_HEADERS);
    });

    // ── TC011: Empty state ───────────────────────────────────────────────────
    await test.step('TC011: Verify empty state "No material consumption entries for this date range." is visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.emptyStateRow);
    });

    // ── TC012: Open Add Entry form ───────────────────────────────────────────
    await test.step('TC012: Click Add Entry and verify Activity and Date fields are visible', async () => {
      await projectMaterialConsumptionPage.clickAddEntry();
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formActivitySelect);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formDateInput);
      const dateValue = await projectMaterialConsumptionPage.formDateInput.inputValue();
      expect(dateValue).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    // ── TC013: Form — Material Name and Unit ─────────────────────────────────
    await test.step('TC013: Verify Material Name input and Unit combobox are visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formMaterialNameInput);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formUnitSelect);
    });

    // ── TC014: Form — stock quantity spinbuttons ──────────────────────────────
    await test.step('TC014: Verify Opening Stock, Received, Consumed and Wastage % spinbuttons are visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formOpeningStockInput);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formReceivedInput);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formConsumedInput);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formWastageInput);
    });

    // ── TC015: Form — user pickers ───────────────────────────────────────────
    await test.step('TC015: Verify Issued By and Received By user picker buttons are visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formIssuedByButton);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formReceivedByButton);
    });

    // ── TC016: Form — Entered by role and Remarks ─────────────────────────────
    await test.step('TC016: Verify Entered by role combobox and Remarks input are visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formEnteredByRoleSelect);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.formRemarksInput);
    });

    // ── TC017: Form — Save and Cancel buttons ─────────────────────────────────
    await test.step('TC017: Verify Save Entry and Cancel buttons are visible', async () => {
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.saveEntryButton);
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.cancelFormButton);
    });

    // ── TC018: Cancel dismisses the form ──────────────────────────────────────
    await test.step('TC018: Click Cancel and verify form is dismissed and Add Entry button returns', async () => {
      await projectMaterialConsumptionPage.cancelEntryForm();
      await expect(projectMaterialConsumptionPage.saveEntryButton).not.toBeVisible();
      await projectMaterialConsumptionPage.verifyElementVisible(projectMaterialConsumptionPage.addEntryButton);
    });

    Logger.testEnd('Project Material Consumption Test', 'COMPLETED');
  });
});