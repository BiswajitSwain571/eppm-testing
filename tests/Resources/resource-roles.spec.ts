import { test, expect } from '../../Fixtures/Resources/resource-roles.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import resourceRolesData from '../../Test-data/Resources/resource-roles.data.json';

test.describe('Resources — Resource Roles', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Resource Roles Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Resource Roles Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Resource Roles page and verify URL and heading', async ({ resourceRolesPage, page }) => {
    await resourceRolesPage.navigateToResourceRoles();
    await expect(page).toHaveURL(/.*\/admin\/resource-roles/);
    await resourceRolesPage.verifyPageHeading();
    await resourceRolesPage.verifyPageSubtitle();
  });

  test('TC002: Should verify all page elements are present', async ({ resourceRolesPage, page }) => {
    const { tableHeaders } = getEnvData(resourceRolesData);

    await resourceRolesPage.navigateToResourceRoles();
    await expect(page).toHaveURL(/.*\/admin\/resource-roles/);
    await resourceRolesPage.verifyPageHeading();
    await resourceRolesPage.verifyPageSubtitle();
    await resourceRolesPage.verifyAddRoleButtonVisible();
    await resourceRolesPage.verifyFilterButtonsVisible();
    await resourceRolesPage.verifySearchInputVisible();
    await resourceRolesPage.verifyTableVisible();
    for (const header of tableHeaders) {
      await resourceRolesPage.verifyElementVisible(
        resourceRolesPage.tableHeaders.filter({ hasText: header }),
      );
    }
    const rowCount = await resourceRolesPage.getRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('TC003: Should filter roles by type tab and search by code', async ({ resourceRolesPage }) => {
    const { sampleRoles } = getEnvData(resourceRolesData);

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.clickFilterButton('Manpower');
    const manpowerCount = await resourceRolesPage.getRowCount();
    expect(manpowerCount).toBeGreaterThan(0);

    await resourceRolesPage.clickFilterButton('All');
    await resourceRolesPage.searchRole(sampleRoles[0].code);
    await resourceRolesPage.verifyElementVisible(
      resourceRolesPage.tableRows.filter({ hasText: sampleRoles[0].code }),
    );
  });

  test('TC004: Should open Add Role dialog and verify form fields are visible', async ({ resourceRolesPage }) => {
    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.addRoleButton.click();
    await resourceRolesPage.page.waitForTimeout(500);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.roleCodeInput);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.roleNameInput);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.saveRoleButton);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.cancelRoleButton);
    await resourceRolesPage.cancelRoleButton.click();
  });

  test('TC005: Should add a new role and verify it appears in the table', async ({ resourceRolesPage }) => {
    const { newRole } = getEnvData(resourceRolesData);
    const uniqueCode = `${newRole.code}-${Date.now().toString().slice(-4)}`;

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.addRole({
      code: uniqueCode,
      name: newRole.name,
      type: newRole.type as 'LABOR' | 'EQUIPMENT' | 'MATERIAL',
    });
    await resourceRolesPage.verifyRoleInTable(uniqueCode);
  });

  test('TC006: Should dismiss Add Role dialog when Cancel is clicked', async ({ resourceRolesPage }) => {
    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.cancelAddRoleForm();
    await resourceRolesPage.verifyTableVisible();
  });

  test('TC007: Should open Edit dialog and verify all form fields are visible', async ({ resourceRolesPage }) => {
    const { editRole } = getEnvData(resourceRolesData);

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.clickEditButtonForRow(editRole.code);
    await resourceRolesPage.page.waitForTimeout(500);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.editCodeInput);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.editNameInput);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.editDescriptionInput);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.editSortOrderInput);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.editActiveCheckbox);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.addRateButton);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.saveChangesButton);
    await resourceRolesPage.verifyElementVisible(resourceRolesPage.editCancelButton);
    await resourceRolesPage.editCancelButton.click();
  });

  test('TC008: Should edit a role and verify changes are saved', async ({ resourceRolesPage }) => {
    const { newRole } = getEnvData(resourceRolesData);
    const timestamp = Date.now().toString().slice(-4);
    const code = `${newRole.code}-EDIT-${timestamp}`;

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.addRole({
      code,
      name: newRole.name,
      type: newRole.type as 'LABOR' | 'EQUIPMENT' | 'MATERIAL',
    });
    await resourceRolesPage.verifyRoleInTable(code);

    const updatedName = `${newRole.name} (Edited)`;
    await resourceRolesPage.editRole(code, { name: updatedName });
    await resourceRolesPage.searchRole(code);
    await resourceRolesPage.verifyElementVisible(
      resourceRolesPage.tableRows.filter({ hasText: updatedName }),
    );
  });

  test('TC009: Should add a rate to a role via Edit dialog and save', async ({ resourceRolesPage }) => {
    const { newRole, rateData } = getEnvData(resourceRolesData);
    const timestamp = Date.now().toString().slice(-4);
    const code = `${newRole.code}-RATE-${timestamp}`;

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.addRole({
      code,
      name: newRole.name,
      type: newRole.type as 'LABOR' | 'EQUIPMENT' | 'MATERIAL',
    });
    await resourceRolesPage.verifyRoleInTable(code);

    await resourceRolesPage.addRateToRole(code, {
      category: rateData.category,
      grade: rateData.grade,
      unit: rateData.unit,
      rate: rateData.rate,
    });
    await resourceRolesPage.searchRole(code);
    await resourceRolesPage.verifyRoleInTable(code);
  });

  test('TC010: Should navigate to Configure Rates page for a role', async ({ resourceRolesPage, page }) => {
    const { editRole } = getEnvData(resourceRolesData);

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.clickConfigureRates(editRole.code);
    await expect(page).toHaveURL(/.*\/admin\/resource-roles\/.+/);
  });

  test('TC011: Should show delete confirmation dialog and keep role when dismissed', async ({ resourceRolesPage }) => {
    const { newRole } = getEnvData(resourceRolesData);
    const timestamp = Date.now().toString().slice(-4);
    const code = `${newRole.code}-DEL-${timestamp}`;

    await resourceRolesPage.navigateToResourceRoles();
    await resourceRolesPage.addRole({
      code,
      name: newRole.name,
      type: newRole.type as 'LABOR' | 'EQUIPMENT' | 'MATERIAL',
    });
    await resourceRolesPage.verifyRoleInTable(code);

    await resourceRolesPage.deleteRole(code, false);
    await resourceRolesPage.verifyRoleInTable(code);
  });
});
