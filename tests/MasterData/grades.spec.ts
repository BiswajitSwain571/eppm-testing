import { test, expect } from '../../Fixtures/MasterData/grades.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import gradesData from '../../Test-data/MasterData/grades.data.json';

test.describe('Master Data — Grades', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Grades: navigation, elements, add, edit', async ({ gradesPage, page }) => {
    Logger.testStart('Grades Test');

    const { tableHeaders, newGrade } = getEnvData(gradesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newGrade.codePrefix}${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Grades page and verify URL', async () => {
      await gradesPage.navigateToGrades();
      await expect(page).toHaveURL(/.*\/admin\/grades/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Grades"', async () => {
      await gradesPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await gradesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: All page elements ────────────────────────────────────────────
    await test.step('TC004: Verify heading, tip banner, new button, table and breadcrumbs', async () => {
      await gradesPage.verifyAllPageElements();
    });

    // ── TC005: Table has at least one row ───────────────────────────────────
    await test.step('TC005: Verify table has at least one existing grade', async () => {
      const count = await gradesPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });

    // ── TC006: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC006: Open Add form and cancel it', async () => {
      await gradesPage.clickNewGrade();
      await gradesPage.verifyAddFormVisible();
      await gradesPage.cancelForm();
    });

    // ── TC007: Add new grade ────────────────────────────────────────────────
    await test.step('TC007: Add a new grade and verify it appears in the table', async () => {
      await gradesPage.clickNewGrade();
      await gradesPage.fillAddForm({
        code,
        name: `${newGrade.name} ${suffix}`,
        description: newGrade.description,
        sortOrder: newGrade.sortOrder,
      });
      await gradesPage.submitAddForm();
      await gradesPage.verifyRowExists(code);
    });

    // ── TC008: Edit the grade ───────────────────────────────────────────────
    await test.step('TC008: Edit the grade name and verify update', async () => {
      await gradesPage.clickEditByCode(code);
      await gradesPage.verifyEditFormVisible();
      await gradesPage.nameInput.clear();
      await gradesPage.fill(gradesPage.nameInput, `${newGrade.updatedName} ${suffix}`);
      await gradesPage.submitEditForm();
      await gradesPage.verifyRowExists(code);
    });

    Logger.testEnd('Grades Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Grades: Cleanup — delete the grade created in Test 1', async ({ gradesPage }) => {
    Logger.testStart('Grades Cleanup');

    await test.step('Navigate to Grades page', async () => {
      await gradesPage.navigateToGrades();
    });

    await test.step('Delete the created grade and verify it is removed', async () => {
      if (createdCode && (await gradesPage.getRowByCode(createdCode).count()) > 0) {
        await gradesPage.deleteByCode(createdCode);
        await gradesPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Grades Cleanup', 'COMPLETED');
  });
});