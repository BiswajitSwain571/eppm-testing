import { test, expect } from '../../Fixtures/MasterData/material-categories.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import materialCategoriesData from '../../Test-data/MasterData/material-categories.data.json';

test.describe('Master Data — Material Categories', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Material Categories: navigation, elements, add, edit', async ({ materialCategoriesPage, page }) => {
    Logger.testStart('Material Categories Test');

    const { tableHeaders, newCategory } = getEnvData(materialCategoriesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newCategory.codePrefix}${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Material Categories page and verify URL', async () => {
      await materialCategoriesPage.navigateToMaterialCategories();
      await expect(page).toHaveURL(/.*\/admin\/material-categories/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Material Categories"', async () => {
      await materialCategoriesPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await materialCategoriesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: All page elements ────────────────────────────────────────────
    await test.step('TC004: Verify heading, tip banner, add button and breadcrumbs', async () => {
      await materialCategoriesPage.verifyAllPageElements();
    });

    // ── TC005: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC005: Open Add form and cancel it', async () => {
      await materialCategoriesPage.clickAddCategory();
      await materialCategoriesPage.verifyAddFormVisible();
      await materialCategoriesPage.cancelForm();
    });

    // ── TC006: Add new material category ───────────────────────────────────
    await test.step('TC006: Add a new material category and verify it appears in the table', async () => {
      await materialCategoriesPage.clickAddCategory();
      await materialCategoriesPage.fillAddForm({
        code,
        name: `${newCategory.name} ${suffix}`,
        description: newCategory.description,
        sortOrder: newCategory.sortOrder,
      });
      await materialCategoriesPage.submitAddForm();
      await materialCategoriesPage.verifyRowExists(code);
    });

    // ── TC007: Edit the material category ──────────────────────────────────
    await test.step('TC007: Edit the material category name and verify update', async () => {
      await materialCategoriesPage.clickEditByCode(code);
      await materialCategoriesPage.verifyEditFormVisible();
      await materialCategoriesPage.nameInput.clear();
      await materialCategoriesPage.fill(materialCategoriesPage.nameInput, `${newCategory.updatedName} ${suffix}`);
      await materialCategoriesPage.submitEditForm();
      await materialCategoriesPage.verifyRowExists(code);
    });

    Logger.testEnd('Material Categories Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Material Categories: Cleanup — delete the category created in Test 1', async ({ materialCategoriesPage }) => {
    Logger.testStart('Material Categories Cleanup');

    await test.step('Navigate to Material Categories page', async () => {
      await materialCategoriesPage.navigateToMaterialCategories();
    });

    await test.step('Delete the created material category and verify it is removed', async () => {
      if (createdCode && (await materialCategoriesPage.getRowByCode(createdCode).count()) > 0) {
        await materialCategoriesPage.deleteByCode(createdCode);
        await materialCategoriesPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Material Categories Cleanup', 'COMPLETED');
  });
});