import { test, expect } from '../../Fixtures/Resources/resource-types.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import resourceTypesData from '../../Test-data/Resources/resource-types.data.json';

test.describe('Resources — Resource Types', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Resource Types: navigation, elements, add, edit', async ({ resourceTypesPage, page }) => {
    Logger.testStart('Resource Types Test');

    const { tableHeaders, systemTypes, newResourceType } = getEnvData(resourceTypesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newResourceType.code}-${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Resource Types page and verify URL', async () => {
      await resourceTypesPage.navigateToResourceTypes();
      await expect(page).toHaveURL(/.*\/admin\/resource-types/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Resource Types"', async () => {
      await resourceTypesPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await resourceTypesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: Table has rows ───────────────────────────────────────────────
    await test.step('TC004: Verify table has at least one row', async () => {
      const rowCount = await resourceTypesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });

    // ── TC005: System rows are locked ───────────────────────────────────────
    await test.step('TC005: Verify system rows show Locked and have no Edit/Delete buttons', async () => {
      for (const systemCode of systemTypes) {
        await resourceTypesPage.verifyRowIsLocked(systemCode);
      }
    });

    // ── TC006: All page elements ────────────────────────────────────────────
    await test.step('TC006: Verify heading, subtitle, add button, table and breadcrumbs', async () => {
      await resourceTypesPage.verifyAllPageElements();
    });

    // ── TC007: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC007: Open Add form and cancel it', async () => {
      await resourceTypesPage.clickNewResourceType();
      await resourceTypesPage.verifyAddFormVisible();
      await resourceTypesPage.cancelForm();
    });

    // ── TC008: Add new resource type ────────────────────────────────────────
    await test.step('TC008: Add a new resource type and verify it appears in the table', async () => {
      await resourceTypesPage.clickNewResourceType();
      await resourceTypesPage.fillAddForm({
        code,
        name: newResourceType.name,
        description: newResourceType.description,
        sortOrder: newResourceType.sortOrder,
      });
      await resourceTypesPage.submitAddForm();
      await resourceTypesPage.verifyRowExists(code);
    });

    // ── TC009: Edit the resource type ───────────────────────────────────────
    await test.step('TC009: Edit the resource type name and verify update', async () => {
      await resourceTypesPage.clickEditByCode(code);
      await resourceTypesPage.verifyEditFormVisible();
      await resourceTypesPage.nameInput.clear();
      await resourceTypesPage.fill(resourceTypesPage.nameInput, newResourceType.updatedName);
      await resourceTypesPage.submitEditForm();
      await resourceTypesPage.verifyRowExists(code);
    });

    Logger.testEnd('Resource Types Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Resource Types: Cleanup — delete the resource type created in Test 1', async ({ resourceTypesPage }) => {
    Logger.testStart('Resource Types Cleanup');

    await test.step('Navigate to Resource Types page', async () => {
      await resourceTypesPage.navigateToResourceTypes();
    });

    await test.step('Delete the created resource type and verify it is removed', async () => {
      if (createdCode && await resourceTypesPage.getRowByCode(createdCode).isVisible()) {
        await resourceTypesPage.clickDeleteByCode(createdCode);
        await resourceTypesPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Resource Types Cleanup', 'COMPLETED');
  });
});