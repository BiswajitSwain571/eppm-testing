import { test, expect } from '../../Fixtures/Plan/project-boq.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import boqData from '../../Test-data/Plan/boq.data.json';

const { projectId: PROJECT_ID } = getEnvData(boqData.page);
const tableHeaders = getEnvData(boqData.tableHeaders);

test.describe('Plan — Project BOQ Tab', () => {
  test('BOQ: navigation, elements, tip banner, table headers, Grand Total, Add BOQ Item form', async ({ projectBoqPage, page }) => {
    Logger.testStart('Project BOQ Tab Test');

    // ── TC001: Navigate to BOQ tab and verify URL ────────────────────────────
    await test.step('TC001: Navigate to BOQ tab and verify URL contains /boq', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/boq/);
    });

    // ── TC002: BOQ tab button is active ──────────────────────────────────────
    await test.step('TC002: Verify BOQ tab button is active', async () => {
      await projectBoqPage.verifyBoqTabActive();
    });

    // ── TC003: Page header ────────────────────────────────────────────────────
    await test.step('TC003: Verify project name and project code are visible in the header', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.projectName);
      await projectBoqPage.verifyElementVisible(projectBoqPage.projectCode);
    });

    // ── TC004: Breadcrumb ─────────────────────────────────────────────────────
    await test.step('TC004: Verify breadcrumb shows Projects link and BOQ label', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.breadcrumbProjects);
      await projectBoqPage.verifyElementVisible(projectBoqPage.breadcrumbBoq);
    });

    // ── TC005: Tip banner ─────────────────────────────────────────────────────
    await test.step('TC005: Verify tip banner "Tip · Bill of Quantities" is visible', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.tipBanner);
    });

    // ── TC006: Page heading and Add BOQ Item button ───────────────────────────
    await test.step('TC006: Verify "Bill of Quantities" heading and Add BOQ Item button are visible', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.boqHeading);
      await projectBoqPage.verifyElementVisible(projectBoqPage.addBoqItemButton);
    });

    // ── TC007: Search input and table ─────────────────────────────────────────
    await test.step('TC007: Verify search input and BOQ table are visible', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.searchInput);
      await projectBoqPage.verifyElementVisible(projectBoqPage.boqTable);
    });

    // ── TC008: All 16 table column headers ────────────────────────────────────
    await test.step('TC008: Verify all 16 column headers are present (Item No., Chapter, Description, Unit, Status, BOQ Qty, BOQ Rate, BOQ Amount, Budgeted Rate, Budgeted Amt, Qty Executed, Actual Rate, Actual Amount, % Complete, Cost Variance, Var %)', async () => {
      await projectBoqPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC009: Grand Total footer row ─────────────────────────────────────────
    await test.step('TC009: Verify Grand Total footer row is visible at the bottom of the table', async () => {
      await projectBoqPage.verifyElementVisible(projectBoqPage.grandTotalRow);
    });

    // ── TC010: Empty state message ────────────────────────────────────────────
    await test.step('TC010: Verify empty state message "No BOQ items yet" is visible when table is empty', async () => {
      await projectBoqPage.verifyEmptyState();
    });

    // ── TC011: Add BOQ Item form — open, verify all fields, cancel ────────────
    await test.step('TC011: Open Add BOQ Item form, verify Item No, Description, Unit, BOQ Qty, BOQ Rate, Budgeted Rate, Qty Executed, Actual Rate fields and Save Item button, then cancel', async () => {
      await projectBoqPage.clickAddBoqItem();
      await projectBoqPage.verifyAddFormVisible();
      await projectBoqPage.verifyElementVisible(projectBoqPage.addFormQtyExecutedInput);
      await projectBoqPage.verifyElementVisible(projectBoqPage.addFormActualRateInput);
      await projectBoqPage.cancelAddBoqItemForm();
      await expect(projectBoqPage.saveItemButton).not.toBeVisible();
    });

    Logger.testEnd('Project BOQ Tab Test', 'COMPLETED');
  });
});