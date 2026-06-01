import { test, expect } from '../../Fixtures/Resources/resource-roles.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import resourceRolesData from '../../Test-data/Resources/resource-roles.data.json';

test.describe('Resources — Resource Roles', () => {
  // Shared across both tests — Test 1 sets it, Test 2 deletes it
  let createdCode = '';

  // ── Test 1: Full flow ───────────────────────────────────────────────────────
  test('Resource Roles: navigation, elements, add, edit', async ({ resourceRolesPage, page }) => {
    Logger.testStart('Resource Roles Test');

    const { tableHeaders, sampleRole, newRole } = getEnvData(resourceRolesData);
    const suffix = Date.now().toString().slice(-6);
    const code = `${newRole.code}-${suffix}`;
    createdCode = code;

    // ── TC001: Navigate and verify URL ─────────────────────────────────────
    await test.step('TC001: Navigate to Resource Roles page and verify URL', async () => {
      await resourceRolesPage.navigateToResourceRoles();
      await expect(page).toHaveURL(/.*\/admin\/resource-roles/);
    });

    // ── TC002: Page heading ─────────────────────────────────────────────────
    await test.step('TC002: Verify page heading is "Resource Roles"', async () => {
      await resourceRolesPage.verifyPageHeading();
    });

    // ── TC003: Table headers ────────────────────────────────────────────────
    await test.step('TC003: Verify all column headers are present', async () => {
      await resourceRolesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC004: Table has rows ───────────────────────────────────────────────
    await test.step('TC004: Verify table has at least one row', async () => {
      const rowCount = await resourceRolesPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });

    // ── TC005: Filter tabs ──────────────────────────────────────────────────
    await test.step('TC005: Verify filter tabs filter the table', async () => {
      await resourceRolesPage.clickFilter('Manpower');
      const manpowerCount = await resourceRolesPage.getRowCount();
      expect(manpowerCount).toBeGreaterThan(0);

      await resourceRolesPage.clickFilter('All');
      const allCount = await resourceRolesPage.getRowCount();
      expect(allCount).toBeGreaterThanOrEqual(manpowerCount);
    });

    // ── TC006: Search ───────────────────────────────────────────────────────
    await test.step('TC006: Search filters rows and clear restores full list', async () => {
      await resourceRolesPage.searchRole(sampleRole.code);
      const filtered = await resourceRolesPage.getRowCount();
      expect(filtered).toBeGreaterThanOrEqual(1);
      await resourceRolesPage.verifyRowExists(sampleRole.code);

      await resourceRolesPage.clearSearch();
      const restored = await resourceRolesPage.getRowCount();
      expect(restored).toBeGreaterThan(filtered);
    });

    // ── TC007: All page elements ────────────────────────────────────────────
    await test.step('TC007: Verify heading, subtitle, add button, filters, search, table and breadcrumbs', async () => {
      await resourceRolesPage.verifyAllPageElements();
    });

    // ── TC008: Add dialog opens and can be cancelled ────────────────────────
    await test.step('TC008: Open Add dialog and cancel it', async () => {
      await resourceRolesPage.clickAddRole();
      await resourceRolesPage.verifyAddDialogVisible();
      await resourceRolesPage.cancelAddDialog();
    });

    // ── TC009: Add new role ─────────────────────────────────────────────────
    await test.step('TC009: Add a new role and verify it appears in the table', async () => {
      await resourceRolesPage.clickAddRole();
      await resourceRolesPage.fillAddForm({
        code,
        name: newRole.name,
        resourceType: newRole.resourceType as 'MANPOWER' | 'EQUIPMENT' | 'MATERIAL',
      });
      await resourceRolesPage.submitAddForm();
      await resourceRolesPage.verifyRowExists(code);
    });

    // ── TC010: Edit the role ────────────────────────────────────────────────
    await test.step('TC010: Edit the role name and verify update', async () => {
      await resourceRolesPage.clickEditByCode(code);
      await resourceRolesPage.verifyEditDialogVisible();
      await resourceRolesPage.editNameInput.clear();
      await resourceRolesPage.fill(resourceRolesPage.editNameInput, newRole.updatedName);
      await resourceRolesPage.submitEditForm();
      await resourceRolesPage.verifyRowExists(code);
    });

    Logger.testEnd('Resource Roles Test', 'COMPLETED');
  });

  // ── Test 2: Cleanup ─────────────────────────────────────────────────────────
  test('Resource Roles: Cleanup — delete the role created in Test 1', async ({ resourceRolesPage }) => {
    Logger.testStart('Resource Roles Cleanup');

    await test.step('Navigate to Resource Roles page', async () => {
      await resourceRolesPage.navigateToResourceRoles();
    });

    await test.step('Delete the created role and verify it is removed', async () => {
      if (await resourceRolesPage.getRowByCode(createdCode).isVisible()) {
        await resourceRolesPage.clickDeleteByCode(createdCode);
        await resourceRolesPage.verifyRowNotExists(createdCode);
      }
    });

    Logger.testEnd('Resource Roles Cleanup', 'COMPLETED');
  });
});