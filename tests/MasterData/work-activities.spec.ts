import { test, expect } from '../../Fixtures/MasterData/work-activities.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import workActivitiesData from '../../Test-data/MasterData/work-activities.data.json';

test.describe('Master Data — Work Activities', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Work Activities: navigation, elements, add, edit', async ({ workActivitiesPage, page }) => {
    Logger.testStart('Work Activities Test');

    const { tableHeaders, newActivity } = getEnvData(workActivitiesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newActivity.code}_${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Work Activities page and verify URL', async () => {
      await workActivitiesPage.navigateToWorkActivities();
      await expect(page).toHaveURL(/.*\/admin\/work-activities/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Work Activities"', async () => {
      await workActivitiesPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await workActivitiesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: All page elements ────────────────────────────────────────────
    await test.step('TC004: Verify heading, tip banner, add button, search, table and breadcrumbs', async () => {
      await workActivitiesPage.verifyAllPageElements();
    });

    // ── TC005: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC005: Open Add form and cancel it', async () => {
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.verifyAddFormVisible();
      await workActivitiesPage.cancelAddForm();
    });

    // ── TC006: Add new activity ─────────────────────────────────────────────
    await test.step('TC006: Add a new work activity and verify it appears in the table', async () => {
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({
        code,
        name: newActivity.name,
      });
      await workActivitiesPage.submitAddForm();
      await workActivitiesPage.verifyRowExists(code);
    });

    // ── TC007: Edit the activity ────────────────────────────────────────────
    await test.step('TC007: Edit the activity name and verify update', async () => {
      await workActivitiesPage.clickEditByCode(code);
      await workActivitiesPage.verifyEditFormVisible();
      await workActivitiesPage.nameInput.clear();
      await workActivitiesPage.fill(workActivitiesPage.nameInput, newActivity.updatedName);
      await workActivitiesPage.submitEditForm();
      await workActivitiesPage.verifyRowExists(code);
    });

    Logger.testEnd('Work Activities Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Work Activities: Cleanup — delete the activity created in Test 1', async ({ workActivitiesPage }) => {
    Logger.testStart('Work Activities Cleanup');

    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('Delete the created activity and verify it is removed', async () => {
      if (createdCode && (await workActivitiesPage.getRowByCode(createdCode).count()) > 0) {
        await workActivitiesPage.clickDeleteByCode(createdCode);
        await workActivitiesPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Work Activities Cleanup', 'COMPLETED');
  });
});