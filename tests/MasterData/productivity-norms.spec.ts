import { test, expect } from '../../Fixtures/MasterData/productivity-norms.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import productivityNormsData from '../../Test-data/MasterData/productivity-norms.data.json';

test.describe('Master Data — Productivity Norms', () => {
  // Shared state — set by Test 1, consumed by cleanup
  let mpWorkActivityCode = '';
  let mpWorkActivityName = '';
  let eqWorkActivityCode = '';
  let eqWorkActivityName = '';

  // ── Test 1: Full flow — elements, add and edit ───────────────────────────────
  test('Productivity Norms: navigation, elements, add, edit', async ({ productivityNormsPage, workActivitiesPage, page }) => {
    Logger.testStart('Productivity Norms Test');

    const { manpowerTableHeaders, equipmentTableHeaders, manpowerNorm, equipmentNorm } = getEnvData(productivityNormsData) as {
      manpowerTableHeaders: string[];
      equipmentTableHeaders: string[];
      manpowerNorm: { workActivityName: string; unit: string; outputPerManDay: number; crewSize: number; updatedCrewSize: number };
      equipmentNorm: { workActivityName: string; unit: string; outputPerDay: number; workingHrsPerDay: number; updatedOutputPerDay: number };
    };

    const suffix = Date.now().toString().slice(-6);
    const mpWaCode = `AUTO_WA_MP_${suffix}`;
    const mpWaName = `${manpowerNorm.workActivityName} ${suffix}`;
    const eqWaCode = `AUTO_WA_EQ_${suffix}`;
    const eqWaName = `${equipmentNorm.workActivityName} ${suffix}`;
    mpWorkActivityCode = mpWaCode;
    mpWorkActivityName = mpWaName;
    eqWorkActivityCode = eqWaCode;
    eqWorkActivityName = eqWaName;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Productivity Norms page and verify URL', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
      await expect(page).toHaveURL(/.*\/admin\/productivity-norms/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Productivity Norms"', async () => {
      await productivityNormsPage.verifyPageHeading();
    });

    // ── TC003: Common page elements ────────────────────────────────────────
    await test.step('TC003: Verify tip banner, Add Norm button, tab filter buttons and breadcrumbs', async () => {
      await productivityNormsPage.verifyAllPageElements();
    });

    // ── TC004: Manpower tab — all columns + search ──────────────────────────
    await test.step('TC004: Switch to Manpower tab and verify all column headers and search input', async () => {
      await productivityNormsPage.clickManpowerTab();
      await productivityNormsPage.verifyTableHeaders(manpowerTableHeaders);
      await productivityNormsPage.verifySearchVisible();
    });

    // ── TC005: Equipment tab — all columns + search ─────────────────────────
    await test.step('TC005: Switch to Equipment tab and verify all column headers and search input', async () => {
      await productivityNormsPage.clickEquipmentTab();
      await productivityNormsPage.verifyTableHeaders(equipmentTableHeaders);
      await productivityNormsPage.verifySearchVisible();
    });

    // ── TC006: Add form opens and can be cancelled ──────────────────────────
    await test.step('TC006: Open Add form and cancel it', async () => {
      await productivityNormsPage.clickAddNorm();
      await productivityNormsPage.verifyAddFormVisible();
      await productivityNormsPage.cancelForm();
    });

    // ── TC007: Create work activity then add a Manpower norm ───────────────
    await test.step('TC007: Create prerequisite work activity, switch to Manpower tab, add norm and verify row', async () => {
      await workActivitiesPage.navigateToWorkActivities();
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({ code: mpWaCode, name: mpWaName });
      await workActivitiesPage.submitAddForm();

      await productivityNormsPage.navigateToProductivityNorms();
      await productivityNormsPage.clickManpowerTab();
      await productivityNormsPage.clickAddNorm();
      await productivityNormsPage.fillAddForm({
        workActivityName: mpWaName,
        normType: 'manpower',
        unit: manpowerNorm.unit,
        outputPerManDay: manpowerNorm.outputPerManDay,
        crewSize: manpowerNorm.crewSize,
      });
      await productivityNormsPage.submitAddForm();
      await productivityNormsPage.verifyRowExists(mpWaName);
    });

    // ── TC008: Edit the Manpower norm ──────────────────────────────────────
    await test.step('TC008: Edit the Manpower norm crew size and verify update', async () => {
      await productivityNormsPage.clickEditByActivity(mpWaName);
      await productivityNormsPage.verifyEditFormVisible();
      await productivityNormsPage.crewSizeInput.clear();
      await productivityNormsPage.fill(productivityNormsPage.crewSizeInput, String(manpowerNorm.updatedCrewSize));
      await productivityNormsPage.submitEditForm();
      await productivityNormsPage.verifyRowExists(mpWaName);
    });

    // ── TC009: Create work activity then add an Equipment norm ─────────────
    await test.step('TC009: Create prerequisite work activity, switch to Equipment tab, add norm and verify row', async () => {
      await workActivitiesPage.navigateToWorkActivities();
      await workActivitiesPage.clickAddActivity();
      await workActivitiesPage.fillAddForm({ code: eqWaCode, name: eqWaName });
      await workActivitiesPage.submitAddForm();

      await productivityNormsPage.navigateToProductivityNorms();
      await productivityNormsPage.clickEquipmentTab();
      await productivityNormsPage.clickAddNorm();
      await productivityNormsPage.fillAddForm({
        workActivityName: eqWaName,
        normType: 'equipment',
        unit: equipmentNorm.unit,
        outputPerDay: equipmentNorm.outputPerDay,
        workingHrsPerDay: equipmentNorm.workingHrsPerDay,
      });
      await productivityNormsPage.submitAddForm();
      await productivityNormsPage.verifyRowExists(eqWaName);
    });

    // ── TC010: Edit the Equipment norm ─────────────────────────────────────
    await test.step('TC010: Edit the Equipment norm output per day and verify update', async () => {
      await productivityNormsPage.clickEditByActivity(eqWaName);
      await productivityNormsPage.verifyEditFormVisible();
      await productivityNormsPage.outputPerDayInput.clear();
      await productivityNormsPage.fill(productivityNormsPage.outputPerDayInput, String(equipmentNorm.updatedOutputPerDay));
      await productivityNormsPage.submitEditForm();
      await productivityNormsPage.verifyRowExists(eqWaName);
    });

    Logger.testEnd('Productivity Norms Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ──────────────────────────────────────────────────────────
  test('Productivity Norms: Cleanup — delete all created norms and work activities', async ({ productivityNormsPage, workActivitiesPage }) => {
    Logger.testStart('Productivity Norms Cleanup');

    // ── TC011: Delete Manpower norm ────────────────────────────────────────
    await test.step('TC011: Delete the Manpower norm and verify removal', async () => {
      await productivityNormsPage.navigateToProductivityNorms();
      await productivityNormsPage.clickManpowerTab();
      if (mpWorkActivityName && (await productivityNormsPage.getRowByActivity(mpWorkActivityName).count()) > 0) {
        await productivityNormsPage.deleteByActivity(mpWorkActivityName);
        await productivityNormsPage.verifyRowNotExists(mpWorkActivityName);
      }
    });

    // ── TC012: Delete Equipment norm ───────────────────────────────────────
    await test.step('TC012: Delete the Equipment norm and verify removal', async () => {
      await productivityNormsPage.clickEquipmentTab();
      if (eqWorkActivityName && (await productivityNormsPage.getRowByActivity(eqWorkActivityName).count()) > 0) {
        await productivityNormsPage.deleteByActivity(eqWorkActivityName);
        await productivityNormsPage.verifyRowNotExists(eqWorkActivityName);
      }
    });

    await test.step('Delete the Manpower prerequisite work activity', async () => {
      await workActivitiesPage.navigateToWorkActivities();
      if (mpWorkActivityCode && (await workActivitiesPage.getRowByCode(mpWorkActivityCode).count()) > 0) {
        await workActivitiesPage.clickDeleteByCode(mpWorkActivityCode);
        await workActivitiesPage.verifyRowNotExists(mpWorkActivityCode);
      }
    });

    await test.step('Delete the Equipment prerequisite work activity', async () => {
      if (eqWorkActivityCode && (await workActivitiesPage.getRowByCode(eqWorkActivityCode).count()) > 0) {
        await workActivitiesPage.clickDeleteByCode(eqWorkActivityCode);
        await workActivitiesPage.verifyRowNotExists(eqWorkActivityCode);
      }
    });

    Logger.testEnd('Productivity Norms Cleanup', 'COMPLETED');
  });
});
