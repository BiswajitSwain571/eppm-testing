import { test, expect } from '../../Fixtures/MasterData/employment-types.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import employmentTypesData from '../../Test-data/MasterData/employment-types.data.json';

test.describe('Master Data — Employment Types', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Employment Types: navigation, elements, add, edit', async ({ employmentTypesPage, page }) => {
    Logger.testStart('Employment Types Test');

    const { tableHeaders, newType } = getEnvData(employmentTypesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newType.codePrefix}${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Employment Types page and verify URL', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
      await expect(page).toHaveURL(/.*\/admin\/employment-types/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Employment Types"', async () => {
      await employmentTypesPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await employmentTypesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: All page elements ────────────────────────────────────────────
    await test.step('TC004: Verify heading, tip banner, add button, search and breadcrumbs', async () => {
      await employmentTypesPage.verifyAllPageElements();
    });

    // ── TC005: Table has at least one row ───────────────────────────────────
    await test.step('TC005: Verify table has at least one existing employment type', async () => {
      const count = await employmentTypesPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });

    // ── TC006: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC006: Open Add form and cancel it', async () => {
      await employmentTypesPage.clickAddType();
      await employmentTypesPage.verifyAddFormVisible();
      await employmentTypesPage.cancelForm();
    });

    // ── TC007: Add new employment type ──────────────────────────────────────
    await test.step('TC007: Add a new employment type and verify it appears in the table', async () => {
      await employmentTypesPage.clickAddType();
      await employmentTypesPage.fillAddForm({
        code,
        name: `${newType.name} ${suffix}`,
        description: newType.description,
        sortOrder: newType.sortOrder,
      });
      await employmentTypesPage.submitAddForm();
      await employmentTypesPage.verifyRowExists(code);
    });

    // ── TC008: Edit the employment type ─────────────────────────────────────
    await test.step('TC008: Edit the employment type name and verify update', async () => {
      await employmentTypesPage.clickEditByCode(code);
      await employmentTypesPage.verifyEditFormVisible();
      await employmentTypesPage.nameInput.clear();
      await employmentTypesPage.fill(employmentTypesPage.nameInput, `${newType.updatedName} ${suffix}`);
      await employmentTypesPage.submitEditForm();
      await employmentTypesPage.verifyRowExists(code);
    });

    Logger.testEnd('Employment Types Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Employment Types: Cleanup — delete the employment type created in Test 1', async ({ employmentTypesPage }) => {
    Logger.testStart('Employment Types Cleanup');

    await test.step('Navigate to Employment Types page', async () => {
      await employmentTypesPage.navigateToEmploymentTypes();
    });

    await test.step('Delete the created employment type and verify it is removed', async () => {
      if (createdCode && (await employmentTypesPage.getRowByCode(createdCode).count()) > 0) {
        await employmentTypesPage.deleteByCode(createdCode);
        await employmentTypesPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Employment Types Cleanup', 'COMPLETED');
  });
});