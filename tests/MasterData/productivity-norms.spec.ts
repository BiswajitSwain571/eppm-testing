import { test, expect } from '../../Fixtures/MasterData/productivity-norms.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import productivityNormsData from '../../Test-data/MasterData/productivity-norms.data.json';

test.describe('Master Data — Productivity Norms', () => {
  // Shared across both tests — Test 1 sets these, Test 2 uses them for cleanup
  let createdWorkActivityCode = '';
  let createdWorkActivityName = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Productivity Norms: navigation, elements, add, edit', async ({ productivityNormsPage, workActivitiesPage, page }) => {
    Logger.testStart('Productivity Norms Test');

    const { tableHeaders, newNorm } = getEnvData(productivityNormsData);
    const suffix = Date.now().toString().slice(-6);
    // Unique work activity for this run — code uses underscores to match server normalisation
    const workActivityCode = `AUTO_WA_${suffix}`;
    const workActivityName = `${newNorm.workActivityName} ${suffix}`;
    createdWorkActivityCode = workActivityCode;
    createdWorkActivityName = workActivityName;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Productivity Norms page and verify URL', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
      await expect(page).toHaveURL(/.*\/admin\/productivity-norms/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Productivity Norms"', async () => {
      await productivityNormsPage.verifyPageHeading();
    });

    // ── TC003: All page elements ────────────────────────────────────────────
    await test.step('TC003: Verify heading, tip banner, add button, filter buttons and breadcrumbs', async () => {
      await productivityNormsPage.verifyAllPageElements();
    });

    // ── TC004: Filter buttons visible ──────────────────────────────────────
    await test.step('TC004: Verify Manpower and Equipment filter buttons are visible', async () => {
      await productivityNormsPage.verifyElementVisible(productivityNormsPage.manpowerFilterButton);
      await productivityNormsPage.verifyElementVisible(productivityNormsPage.equipmentFilterButton);
    });

    // ── TC005: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC005: Open Add form and cancel it', async () => {
      await productivityNormsPage.clickAddNorm();
      await productivityNormsPage.verifyAddFormVisible();
      await productivityNormsPage.cancelForm();
    });

    // ── TC006: Create prerequisite work activity then add a productivity norm
    await test.step('TC006: Create work activity then add a productivity norm and verify it appears in the table', async () => {
      // Create the work activity the norm will reference
      await workActivitiesPage.navigateToWorkActivities();
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({ code: workActivityCode, name: workActivityName });
      await workActivitiesPage.submitAddForm();

      // Add the productivity norm using that activity
      await productivityNormsPage.navigateToProductivityNorms();
      await productivityNormsPage.clickAddNorm();
      await productivityNormsPage.fillAddForm({
        workActivityName,
        unit: newNorm.unit,
        outputPerManDay: newNorm.outputPerManDay,
        crewSize: newNorm.crewSize,
      });
      await productivityNormsPage.submitAddForm();
      await productivityNormsPage.verifyRowExists(workActivityName);
    });

    // ── TC007: Edit the norm ────────────────────────────────────────────────
    await test.step('TC007: Edit the productivity norm crew size and verify update', async () => {
      await productivityNormsPage.clickEditByActivity(workActivityName);
      await productivityNormsPage.verifyEditFormVisible();
      await productivityNormsPage.crewSizeInput.clear();
      await productivityNormsPage.fill(productivityNormsPage.crewSizeInput, String(newNorm.updatedCrewSize));
      await productivityNormsPage.submitEditForm();
      await productivityNormsPage.verifyRowExists(workActivityName);
    });

    Logger.testEnd('Productivity Norms Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Productivity Norms: Cleanup — delete norm and work activity created in Test 1', async ({ productivityNormsPage, workActivitiesPage }) => {
    Logger.testStart('Productivity Norms Cleanup');

    await test.step('Delete the created productivity norm', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
      if (createdWorkActivityName && (await productivityNormsPage.getRowByActivity(createdWorkActivityName).count()) > 0) {
        await productivityNormsPage.deleteByActivity(createdWorkActivityName);
        await productivityNormsPage.verifyRowNotExists(createdWorkActivityName);
      }
    });

    await test.step('Delete the prerequisite work activity', async () => {
      await workActivitiesPage.navigateToWorkActivities();
      if (createdWorkActivityCode && (await workActivitiesPage.getRowByCode(createdWorkActivityCode).count()) > 0) {
        await workActivitiesPage.clickDeleteByCode(createdWorkActivityCode);
        await workActivitiesPage.verifyRowNotExists(createdWorkActivityCode);
      }
    });

    Logger.testEnd('Productivity Norms Cleanup', 'COMPLETED');
  });
});