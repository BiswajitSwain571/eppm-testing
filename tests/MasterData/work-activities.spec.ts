import { test, expect } from '../../Fixtures/MasterData/work-activities.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import workActivitiesData from '../../Test-data/MasterData/work-activities.data.json';

test.describe('Master Data — Work Activities', () => {
  // Shared across tests — set by creators, consumed by cleanup
  let createdCode = '';
  const normCodes: Record<string, string> = {};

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

  // ── Test 2: Norm combination — Series ──────────────────────────────────────
  test('Work Activities: Add with Series norm combination', async ({ workActivitiesPage }) => {
    Logger.testStart('Work Activities — Series Norm');

    const { normActivities } = getEnvData(workActivitiesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${normActivities.series.code}_${suffix}`;
    normCodes['series'] = code;

    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('TC008: Add activity with Series norm combination and verify it appears in the table', async () => {
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({ code, name: normActivities.series.name, normCombination: 'series' });
      await workActivitiesPage.submitAddForm();
      await workActivitiesPage.verifyRowExists(code);
    });

    Logger.testEnd('Work Activities — Series Norm', 'COMPLETED');
  });

  // ── Test 3: Norm combination — Parallel ─────────────────────────────────────
  test('Work Activities: Add with Parallel norm combination', async ({ workActivitiesPage }) => {
    Logger.testStart('Work Activities — Parallel Norm');

    const { normActivities } = getEnvData(workActivitiesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${normActivities.parallel.code}_${suffix}`;
    normCodes['parallel'] = code;

    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('TC009: Add activity with Parallel norm combination and verify it appears in the table', async () => {
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({ code, name: normActivities.parallel.name, normCombination: 'parallel' });
      await workActivitiesPage.submitAddForm();
      await workActivitiesPage.verifyRowExists(code);
    });

    Logger.testEnd('Work Activities — Parallel Norm', 'COMPLETED');
  });

  // ── Test 4: Norm combination — Substitute ───────────────────────────────────
  test('Work Activities: Add with Substitute norm combination', async ({ workActivitiesPage }) => {
    Logger.testStart('Work Activities — Substitute Norm');

    const { normActivities } = getEnvData(workActivitiesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${normActivities.substitute.code}_${suffix}`;
    normCodes['substitute'] = code;

    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('TC010: Add activity with Substitute norm combination and verify it appears in the table', async () => {
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({ code, name: normActivities.substitute.name, normCombination: 'substitute' });
      await workActivitiesPage.submitAddForm();
      await workActivitiesPage.verifyRowExists(code);
    });

    Logger.testEnd('Work Activities — Substitute Norm', 'COMPLETED');
  });

  // ── Test 5: Cleanup ─────────────────────────────────────────────────────────
  test('Work Activities: Cleanup — delete all activities created in previous tests', async ({ workActivitiesPage }) => {
    Logger.testStart('Work Activities Cleanup');

    await test.step('Navigate to Work Activities page', async () => {
      await workActivitiesPage.navigateToWorkActivities();
    });

    await test.step('TC011: Delete the activity created in Test 1 and verify it is removed', async () => {
      if (createdCode && (await workActivitiesPage.getRowByCode(createdCode).count()) > 0) {
        await workActivitiesPage.clickDeleteByCode(createdCode);
        await workActivitiesPage.verifyRowNotExists(createdCode);
      }
    });

    for (const [norm, code] of Object.entries(normCodes)) {
      await test.step(`Delete ${norm} norm activity (${code}) and verify it is removed`, async () => {
        if (code && (await workActivitiesPage.getRowByCode(code).count()) > 0) {
          await workActivitiesPage.clickDeleteByCode(code);
          await workActivitiesPage.verifyRowNotExists(code);
        }
      });
    }

    Logger.testEnd('Work Activities Cleanup', 'COMPLETED');
  });
});