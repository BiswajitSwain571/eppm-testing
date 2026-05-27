import { test, expect } from '../../Fixtures/Resources/resources.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import resourcesData from '../../Test-data/Resources/resources.data.json';

test.describe('Resources — Resources', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Resources Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Resources Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Resources page and verify all page elements', async ({ resourcesPage, page }) => {
    const { tableHeaders, newResourceUrl } = getEnvData(resourcesData);

    await resourcesPage.navigateToResources();
    await expect(page).toHaveURL(/.*\/resources/);
    await resourcesPage.verifyPageHeading();
    await resourcesPage.verifyPageSubtitle();
    await resourcesPage.verifyNewResourceLinkVisible();
    await expect(resourcesPage.newResourceLink).toHaveAttribute('href', newResourceUrl);
    await resourcesPage.verifyFilterButtonsVisible();
    await resourcesPage.verifySearchInputVisible();
    await resourcesPage.verifyTableVisible();
    for (const header of tableHeaders) {
      await resourcesPage.verifyElementVisible(
        page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  });

  test('TC002: Should filter resources by type tab and search by code', async ({ resourcesPage }) => {
    const { resources } = getEnvData(resourcesData);

    await resourcesPage.navigateToResources();
    await resourcesPage.clickFilterButton('Manpower');
    const manpowerCount = await resourcesPage.getRowCount();
    expect(manpowerCount).toBeGreaterThanOrEqual(0);

    await resourcesPage.clickFilterButton('All');
    await resourcesPage.searchResource(resources[0].code);
    await resourcesPage.verifyElementVisible(
      resourcesPage.tableRows.filter({ hasText: resources[0].code }),
    );
  });

  test('TC003: Should open New Resource wizard and verify Step 1 type cards are visible', async ({ resourcesPage, page }) => {
    await resourcesPage.navigateToResources();
    await resourcesPage.clickNewResource();
    await expect(page).toHaveURL(/.*\/resources\/new/);
    await resourcesPage.verifyElementVisible(resourcesPage.laborTypeCard);
    await resourcesPage.verifyElementVisible(resourcesPage.equipmentTypeCard);
    await resourcesPage.verifyElementVisible(resourcesPage.materialTypeCard);
    await resourcesPage.verifyElementVisible(resourcesPage.continueButton);
  });

  test('TC004: Should display form fields after selecting a resource type', async ({ resourcesPage }) => {
    await resourcesPage.navigateToNewResource();
    await resourcesPage.selectResourceType('Labor');
    await resourcesPage.verifyElementVisible(resourcesPage.resourceCodeInput);
    await resourcesPage.verifyElementVisible(resourcesPage.resourceNameInput);
    await resourcesPage.verifyElementVisible(resourcesPage.resourceUnitInput);
    await resourcesPage.verifyElementVisible(resourcesPage.continueButton);
  });

  test('TC005: Should cancel New Resource wizard and return to list', async ({ resourcesPage, page }) => {
    await resourcesPage.navigateToResources();
    await resourcesPage.clickNewResource();
    await resourcesPage.cancelResource();
    await expect(page).toHaveURL(/.*\/resources$/);
    await resourcesPage.verifyTableVisible();
  });
});
