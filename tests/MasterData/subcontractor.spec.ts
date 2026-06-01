import { test, expect } from '../../Fixtures/MasterData/subcontractor.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import masterData from '../../Test-data/MasterData/master-data.data.json';

test.describe('Master Data — Sub-Contractors', () => {
  // Tracks the code created during the test so afterEach can always clean up
  let createdCode = '';

  test.afterEach(async ({ subcontractorPage }) => {
    Logger.testEnd('Subcontractor Test', 'COMPLETED');
    if (!createdCode) return;
    await subcontractorPage.navigateToSubcontractor();
    if (await subcontractorPage.getRowByCode(createdCode).isVisible()) {
      await subcontractorPage.clickDeleteByCode(createdCode);
    }
    createdCode = '';
  });

  test('Sub-Contractors: Full flow — navigation, elements, add, edit, search', async ({ subcontractorPage, page }) => {
    Logger.testStart('Subcontractor Test');

    const { tableHeaders, testRecord } = getEnvData(masterData.subcontractor);
    const suffix = Date.now().toString().slice(-6);
    const code = `${testRecord.code}-${suffix}`;
    createdCode = code; // register before creation so afterEach cleans up even if a step fails

    // ── TC001: Navigate and verify URL ───────────────────────────────────────
    await test.step('TC001: Navigate to Sub-Contractors page and verify URL', async () => {
      await subcontractorPage.navigateToSubcontractor();
      await expect(page).toHaveURL(/.*\/admin\/sub-contractors/);
    });

    // ── TC002: Page heading ──────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Sub-Contractors"', async () => {
      await subcontractorPage.verifyPageHeading();
    });

    // ── TC003: Table headers ─────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await subcontractorPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: Table has rows ────────────────────────────────────────────────
    await test.step('TC004: Verify table has at least one row', async () => {
      const rowCount = await subcontractorPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });

    // ── TC005: Add dialog opens and can be cancelled ─────────────────────────
    await test.step('TC005: Open Add dialog and cancel it', async () => {
      await subcontractorPage.verifyElementVisible(subcontractorPage.addSubcontractorButton);
      await subcontractorPage.clickAddSubcontractor();
      await subcontractorPage.verifyAddDialogVisible();
      await subcontractorPage.cancelDialog();
    });

    // ── TC006: All page elements visible ─────────────────────────────────────
    await test.step('TC006: Verify heading, subtitle, add button, search, table and breadcrumbs', async () => {
      await subcontractorPage.verifyAllPageElements();
    });

    // ── TC007: Add new sub-contractor ────────────────────────────────────────
    await test.step('TC007: Add a new sub-contractor and verify it appears in the table', async () => {
      await subcontractorPage.clickAddSubcontractor();
      await subcontractorPage.verifyAddDialogVisible();
      await subcontractorPage.fillAddForm({
        code,
        name: testRecord.name,
        location: testRecord.location,
        contactName: testRecord.contactName,
        contactNumber: testRecord.contactNumber,
        remarks: testRecord.remarks,
      });
      await subcontractorPage.submitAddForm();
      await subcontractorPage.verifyRowExists(code);
    });

    // ── TC008: Edit the sub-contractor ───────────────────────────────────────
    await test.step('TC008: Edit the sub-contractor name and verify update', async () => {
      await subcontractorPage.clickEditByCode(code);
      await subcontractorPage.verifyEditDialogVisible();
      await subcontractorPage.nameInput.clear();
      await subcontractorPage.fill(subcontractorPage.nameInput, testRecord.updatedName);
      await subcontractorPage.submitEditForm();
      await subcontractorPage.verifyRowExists(code);
    });

    // ── TC009: Search ────────────────────────────────────────────────────────
    await test.step('TC009: Search filters rows and clear restores full list', async () => {
      await subcontractorPage.searchSubcontractor(code);
      const filtered = await subcontractorPage.getRowCount();
      expect(filtered).toBe(1);
      await subcontractorPage.verifyRowExists(code);

      await subcontractorPage.clearSearch();
      const restored = await subcontractorPage.getRowCount();
      expect(restored).toBeGreaterThan(1);
    });
  });
});