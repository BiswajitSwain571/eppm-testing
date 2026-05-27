import { test, expect } from '../../Fixtures/Resources/resource-types.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import resourceTypesData from '../../Test-data/Resources/resource-types.data.json';

test.describe('Resources — Resource Types', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Resource Types Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Resource Types Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Resource Types page and verify all page elements', async ({ resourceTypesPage, page }) => {
    const { tableHeaders } = getEnvData(resourceTypesData);

    await resourceTypesPage.navigateToResourceTypes();
    await expect(page).toHaveURL(/.*\/admin\/resource-types/);
    await resourceTypesPage.verifyPageHeading();
    await resourceTypesPage.verifyPageSubtitle();
    await resourceTypesPage.verifyNewResourceTypeButtonVisible();
    await resourceTypesPage.verifyTableVisible();
    for (const header of tableHeaders) {
      await resourceTypesPage.verifyElementVisible(
        resourceTypesPage.tableHeaders.filter({ hasText: header }),
      );
    }
    await resourceTypesPage.verifyElementVisible(resourceTypesPage.systemBadge);
    await resourceTypesPage.verifyElementVisible(resourceTypesPage.lockedBadge);
  });

  test('TC002: Should open New Resource Type form and verify form fields are visible', async ({ resourceTypesPage }) => {
    await resourceTypesPage.navigateToResourceTypes();
    await resourceTypesPage.newResourceTypeButton.click();
    await resourceTypesPage.page.waitForTimeout(500);
    await resourceTypesPage.verifyElementVisible(resourceTypesPage.codeInput);
    await resourceTypesPage.verifyElementVisible(resourceTypesPage.nameInput);
    await resourceTypesPage.verifyElementVisible(resourceTypesPage.createButton);
    await resourceTypesPage.verifyElementVisible(resourceTypesPage.cancelButton);
  });

  test('TC003: Should create a new resource type and verify it appears in the table', async ({ resourceTypesPage }) => {
    const { newResourceType } = getEnvData(resourceTypesData);
    const uniqueCode = `${newResourceType.code}-${Date.now().toString().slice(-4)}`;

    await resourceTypesPage.navigateToResourceTypes();
    await resourceTypesPage.createResourceType({
      code: uniqueCode,
      name: newResourceType.name,
      description: newResourceType.description,
      sortOrder: newResourceType.sortOrder,
    });
    await resourceTypesPage.verifyResourceTypeInTable(uniqueCode);
  });

  test('TC004: Should dismiss New Resource Type form when Cancel is clicked', async ({ resourceTypesPage }) => {
    await resourceTypesPage.navigateToResourceTypes();
    await resourceTypesPage.cancelNewResourceTypeForm();
    await resourceTypesPage.verifyTableVisible();
    await resourceTypesPage.verifyPageHeading();
  });
});
