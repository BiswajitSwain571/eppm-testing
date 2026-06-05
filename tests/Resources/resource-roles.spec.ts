import { test, expect } from '../../Fixtures/Resources/resource-roles.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import resourceRolesData from '../../Test-data/Resources/resource-roles.data.json';

test.describe('Resources — Resource Roles', () => {
  // Shared codes set by add tests, consumed by cleanup
  let manpowerCode = '';
  let equipmentCode = '';
  let materialCode = '';

  // ── Test 1: Navigation & page elements ──────────────────────────────────────
  test('TC001-TC008: Navigation, page elements and add dialog', async ({ resourceRolesPage, page }) => {
    Logger.testStart('Resource Roles Test');

    const { tableHeaders, sampleRole } = getEnvData(resourceRolesData);

    await test.step('TC001: Navigate to Resource Roles page and verify URL', async () => {
      await resourceRolesPage.navigateToResourceRoles();
      await expect(page).toHaveURL(/.*\/admin\/resource-roles/);
    });

    await test.step('TC002: Verify page heading is "Resource Roles"', async () => {
      await resourceRolesPage.verifyPageHeading();
    });

    await test.step('TC003: Verify all column headers are present', async () => {
      await resourceRolesPage.verifyTableHeaders(tableHeaders);
    });

    await test.step('TC004: Verify table has at least one row', async () => {
      const rowCount = await resourceRolesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });

    await test.step('TC005: Verify filter tabs (Manpower, Equipment, Material) filter the table', async () => {
      await resourceRolesPage.clickFilter('Manpower');
      const manpowerCount = await resourceRolesPage.getRowCount();
      expect(manpowerCount).toBeGreaterThan(0);

      await resourceRolesPage.clickFilter('Equipment');
      // Equipment tab may have 0 rows in a fresh env — just verify the tab is clickable
      const equipmentCount = await resourceRolesPage.getRowCount();
      expect(equipmentCount).toBeGreaterThanOrEqual(0);

      await resourceRolesPage.clickFilter('Material');
      const materialCount = await resourceRolesPage.getRowCount();
      expect(materialCount).toBeGreaterThanOrEqual(0);

      await resourceRolesPage.clickFilter('All');
      const allCount = await resourceRolesPage.getRowCount();
      expect(allCount).toBeGreaterThanOrEqual(manpowerCount);
    });

    await test.step('TC006: Search filters rows and clear restores full list', async () => {
      await resourceRolesPage.searchRole(sampleRole.code);
      const filtered = await resourceRolesPage.getRowCount();
      expect(filtered).toBeGreaterThanOrEqual(1);
      await resourceRolesPage.verifyRowExists(sampleRole.code);

      await resourceRolesPage.clearSearch();
      const restored = await resourceRolesPage.getRowCount();
      expect(restored).toBeGreaterThan(filtered);
    });

    await test.step('TC007: Verify all page elements (heading, subtitle, button, filters, search, table, breadcrumbs)', async () => {
      await resourceRolesPage.verifyAllPageElements();
    });

    await test.step('TC008: Open Add dialog and cancel it', async () => {
      await resourceRolesPage.clickAddRole();
      await resourceRolesPage.verifyAddDialogVisible();
      await resourceRolesPage.cancelAddDialog();
    });

    Logger.testEnd('Resource Roles Test', 'COMPLETED');
  });

  // ── Test 2: Add Manpower role + edit + configure rate ───────────────────────
  test('TC009-TC011: Add, edit and configure rate — Manpower', async ({ resourceRolesPage }) => {
    Logger.testStart('Resource Roles — Manpower Flow');

    const { newRole, manpowerRateConfig } = getEnvData(resourceRolesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newRole.code}-${suffix}`;
    manpowerCode = code;

    await test.step('Navigate to Resource Roles page', async () => {
      await resourceRolesPage.navigateToResourceRoles();
    });

    await test.step('TC009: Add a new Manpower role and verify it appears in the table', async () => {
      await resourceRolesPage.clickAddRole();
      await resourceRolesPage.fillAddForm({
        code,
        name: newRole.name,
        resourceType: 'MANPOWER',
      });
      await resourceRolesPage.submitAddForm();
      await resourceRolesPage.verifyRowExists(code);
    });

    await test.step('TC010: Edit the Manpower role name and verify update', async () => {
      await resourceRolesPage.clickEditByCode(code);
      await resourceRolesPage.verifyEditDialogVisible();
      await resourceRolesPage.editNameInput.clear();
      await resourceRolesPage.fill(resourceRolesPage.editNameInput, newRole.updatedName);
      await resourceRolesPage.submitEditForm();
      await resourceRolesPage.verifyRowExists(code);
    });

    await test.step('TC011: Configure rate for Manpower role — add rate and verify row', async () => {
      await resourceRolesPage.clickConfigureRatesByCode(code);
      await resourceRolesPage.verifyRatesPageHeading('Manpower');
      await resourceRolesPage.clickAddRateButton();
      await resourceRolesPage.fillRateForm({
        category: manpowerRateConfig.category,
        grade: manpowerRateConfig.grade,
        unit: manpowerRateConfig.unit,
        rate: manpowerRateConfig.rate,
      });
      await resourceRolesPage.submitRateForm();
      await resourceRolesPage.verifyRateRowExists(manpowerRateConfig.category);
    });

    Logger.testEnd('Resource Roles — Manpower Flow', 'COMPLETED');
  });

  // ── Test 3: Add Equipment role + configure rate ─────────────────────────────
  test('TC012-TC013: Add and configure rate — Equipment', async ({ resourceRolesPage }) => {
    Logger.testStart('Resource Roles — Equipment Flow');

    const { equipmentRole, equipmentRateConfig } = getEnvData(resourceRolesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${equipmentRole.code}-${suffix}`;
    equipmentCode = code;

    await test.step('Navigate to Resource Roles page', async () => {
      await resourceRolesPage.navigateToResourceRoles();
    });

    await test.step('TC012: Add a new Equipment role and verify it appears in the table', async () => {
      await resourceRolesPage.clickAddRole();
      await resourceRolesPage.fillAddForm({
        code,
        name: equipmentRole.name,
        resourceType: 'EQUIPMENT',
      });
      await resourceRolesPage.submitAddForm();
      await resourceRolesPage.verifyRowExists(code);
    });

    await test.step('TC013: Configure variant for Equipment role — verify heading, add variant, verify row', async () => {
      await resourceRolesPage.clickConfigureRatesByCode(code);
      await resourceRolesPage.verifyRatesPageHeading('Equipment');
      await resourceRolesPage.clickAddVariantButton();
      await resourceRolesPage.fillEquipmentVariantForm({
        make: equipmentRateConfig.make,
        model: equipmentRateConfig.model,
        unit: equipmentRateConfig.unit,
        rate: equipmentRateConfig.rate,
      });
      await resourceRolesPage.submitRateForm();
      await resourceRolesPage.verifyEquipmentVariantRowExists(equipmentRateConfig.make);
    });

    Logger.testEnd('Resource Roles — Equipment Flow', 'COMPLETED');
  });

  // ── Test 4: Add Material role + configure rate ──────────────────────────────
  test('TC014-TC015: Add and configure rate — Material', async ({ resourceRolesPage }) => {
    Logger.testStart('Resource Roles — Material Flow');

    const { materialRole, materialRateConfig } = getEnvData(resourceRolesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${materialRole.code}-${suffix}`;
    materialCode = code;

    await test.step('Navigate to Resource Roles page', async () => {
      await resourceRolesPage.navigateToResourceRoles();
    });

    await test.step('TC014: Add a new Material role and verify it appears in the table', async () => {
      await resourceRolesPage.clickAddRole();
      await resourceRolesPage.fillAddForm({
        code,
        name: materialRole.name,
        resourceType: 'MATERIAL',
      });
      await resourceRolesPage.submitAddForm();
      await resourceRolesPage.verifyRowExists(code);
    });

    await test.step('TC015: Configure variant for Material role — verify heading, add variant, verify row', async () => {
      await resourceRolesPage.clickConfigureRatesByCode(code);
      await resourceRolesPage.verifyRatesPageHeading('Material');
      await resourceRolesPage.clickAddVariantButton();
      await resourceRolesPage.fillMaterialVariantForm({
        spec: materialRateConfig.spec,
        unit: materialRateConfig.unit,
        rate: materialRateConfig.rate,
      });
      await resourceRolesPage.submitRateForm();
      await resourceRolesPage.verifyMaterialVariantRowExists(materialRateConfig.spec);
    });

    Logger.testEnd('Resource Roles — Material Flow', 'COMPLETED');
  });

  // ── Test 5: Cleanup ─────────────────────────────────────────────────────────
  test('Cleanup: delete all roles created in Tests 2–4', async ({ resourceRolesPage }) => {
    Logger.testStart('Resource Roles Cleanup');

    await test.step('Navigate to Resource Roles page', async () => {
      await resourceRolesPage.navigateToResourceRoles();
    });

    await test.step('Delete Manpower role and verify removal', async () => {
      if (manpowerCode && await resourceRolesPage.getRowByCode(manpowerCode).isVisible()) {
        await resourceRolesPage.clickDeleteByCode(manpowerCode);
        await resourceRolesPage.verifyRowNotExists(manpowerCode);
      }
    });

    await test.step('Delete Equipment role and verify removal', async () => {
      if (equipmentCode && await resourceRolesPage.getRowByCode(equipmentCode).isVisible()) {
        await resourceRolesPage.clickDeleteByCode(equipmentCode);
        await resourceRolesPage.verifyRowNotExists(equipmentCode);
      }
    });

    await test.step('Delete Material role and verify removal', async () => {
      if (materialCode && await resourceRolesPage.getRowByCode(materialCode).isVisible()) {
        await resourceRolesPage.clickDeleteByCode(materialCode);
        await resourceRolesPage.verifyRowNotExists(materialCode);
      }
    });

    Logger.testEnd('Resource Roles Cleanup', 'COMPLETED');
  });
});
