import { test, expect } from '../../Fixtures/MasterData/project-categories.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import projectCategoriesData from '../../Test-data/MasterData/project-categories.data.json';

test.describe('Master Data — Project Categories', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Project Categories: navigation, elements, add, edit', async ({ projectCategoriesPage, page }) => {
    Logger.testStart('Project Categories Test');

    const { newCategory } = getEnvData(projectCategoriesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newCategory.code}-${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Project Categories page and verify URL', async () => {
      await projectCategoriesPage.navigateToProjectCategories();
      await expect(page).toHaveURL(/.*\/admin\/project-categories/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Project Categories"', async () => {
      await projectCategoriesPage.verifyPageHeading();
    });

    // ── TC003: All page elements ────────────────────────────────────────────
    await test.step('TC003: Verify heading, subtitle, new button and breadcrumbs', async () => {
      await projectCategoriesPage.verifyAllPageElements();
    });

    // ── TC004: Cards grid has entries ───────────────────────────────────────
    await test.step('TC004: Verify cards grid has at least one category', async () => {
      const count = await projectCategoriesPage.getCategoryCount();
      expect(count).toBeGreaterThan(0);
    });

    // ── TC005: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC005: Open Add form and cancel it', async () => {
      await projectCategoriesPage.clickNewCategory();
      await projectCategoriesPage.verifyAddFormVisible();
      await projectCategoriesPage.cancelForm();
    });

    // ── TC006: Add new category ─────────────────────────────────────────────
    await test.step('TC006: Add a new category and verify it appears in the grid', async () => {
      await projectCategoriesPage.clickNewCategory();
      await projectCategoriesPage.fillAddForm({
        code,
        name: newCategory.name,
        description: newCategory.description,
        sortOrder: newCategory.sortOrder,
      });
      await projectCategoriesPage.submitAddForm();
      await projectCategoriesPage.verifyCategoryCardVisible(code);
    });

    // ── TC007: Edit the category ────────────────────────────────────────────
    await test.step('TC007: Edit the category name and verify update', async () => {
      await projectCategoriesPage.clickEditByCode(code);
      await projectCategoriesPage.verifyEditFormVisible();
      await projectCategoriesPage.nameInput.clear();
      await projectCategoriesPage.fill(projectCategoriesPage.nameInput, newCategory.updatedName);
      await projectCategoriesPage.submitEditForm();
      await projectCategoriesPage.verifyCategoryCardVisible(code);
    });

    Logger.testEnd('Project Categories Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Project Categories: Cleanup — delete the category created in Test 1', async ({ projectCategoriesPage }) => {
    Logger.testStart('Project Categories Cleanup');

    await test.step('Navigate to Project Categories page', async () => {
      await projectCategoriesPage.navigateToProjectCategories();
    });

    await test.step('Delete the created category and verify it is removed', async () => {
      if (createdCode && (await projectCategoriesPage.getCategoryCard(createdCode).count()) > 0) {
        await projectCategoriesPage.deleteCategory(createdCode);
        await projectCategoriesPage.verifyCategoryCardNotVisible(createdCode);
      }
    });

    Logger.testEnd('Project Categories Cleanup', 'COMPLETED');
  });
});