import { test, expect } from '../../Fixtures/Admin/users.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import usersData from '../../Test-data/Admin/users.data.json';

test.describe('Admin — Users', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Users Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Users Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Users page and verify URL and heading', async ({ usersPage, page }) => {
    await usersPage.navigateToUsers();
    await expect(page).toHaveURL(/.*\/admin\/users/);
    await usersPage.verifyPageHeading();
    await usersPage.verifyPageSubtitle();
  });

  test('TC002: Should verify all page elements and user count label are present', async ({ usersPage }) => {
    const { tableHeaders } = getEnvData(usersData);

    await usersPage.navigateToUsers();
    await usersPage.verifyNewUserButtonVisible();
    await usersPage.verifyFiltersVisible();
    await usersPage.verifyPresenceFilterButtonsVisible();
    await usersPage.verifyTableVisible();
    for (const header of tableHeaders) {
      await usersPage.verifyElementVisible(usersPage.tableHeaders.filter({ hasText: header }));
    }
    const rowCount = await usersPage.getRowCount();
    expect(rowCount).toBeGreaterThan(0);
    const countText = await usersPage.getUserCountText();
    expect(countText).toMatch(/\d+ of \d+ users/);
  });

  test('TC003: Should filter the table by search and by department', async ({ usersPage }) => {
    const { sampleUser, departmentOptions } = getEnvData(usersData);

    await usersPage.navigateToUsers();

    await usersPage.searchUser(sampleUser.username);
    await usersPage.verifyUserInTable(sampleUser.username);
    const filteredCount = await usersPage.getRowCount();
    expect(filteredCount).toBeGreaterThanOrEqual(1);

    await usersPage.searchUser('');
    await usersPage.filterByDepartment(departmentOptions[1]);
    await usersPage.verifyTableVisible();
    await usersPage.filterByDepartment(departmentOptions[0]);
  });

  test('TC004: Should verify all presence filter tabs are visible and filter the table', async ({ usersPage }) => {
    const { presenceFilters } = getEnvData(usersData);

    await usersPage.navigateToUsers();
    await usersPage.verifyPresenceFilterButtonsVisible();

    for (const filter of presenceFilters.slice(1)) {
      await usersPage.clickPresenceFilter(filter as 'ON SITE' | 'ON LEAVE' | 'TRANSFERRED' | 'RELEASED');
      await usersPage.verifyTableVisible();
    }

    await usersPage.clickPresenceFilter('All');
    const rowCount = await usersPage.getRowCount();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('TC005: Should display Edit button, Deactivate button, and Enabled toggle in each row', async ({ usersPage }) => {
    await usersPage.navigateToUsers();
    await usersPage.verifyElementVisible(usersPage.editButtons.first());
    await usersPage.verifyElementVisible(usersPage.deactivateButtons.first());
    await usersPage.verifyElementVisible(usersPage.enabledToggles.first());
  });

  test('TC006: Should open Edit dialog and verify all sections and buttons are visible', async ({ usersPage }) => {
    const { sampleUser } = getEnvData(usersData);

    await usersPage.navigateToUsers();
    await usersPage.openEditDialog(sampleUser.username);
    await usersPage.verifyEditDialogVisible();
    await usersPage.verifyEditDialogIdentityFields();
    await usersPage.verifyEditDialogLifecycleFields();
    await usersPage.verifyEditDialogAccessFields();
    await usersPage.verifyEditDialogButtons();
    await usersPage.cancelEditDialog();
  });

  test('TC007: Should dismiss Edit dialog when Cancel is clicked', async ({ usersPage }) => {
    const { sampleUser } = getEnvData(usersData);

    await usersPage.navigateToUsers();
    await usersPage.openEditDialog(sampleUser.username);
    await usersPage.verifyEditDialogVisible();
    await usersPage.cancelEditDialog();
    await expect(usersPage.editDialog).not.toBeVisible();
  });

  test('TC008: Should edit a user designation and verify the user remains in the table', async ({ usersPage }) => {
    const { editUser } = getEnvData(usersData);
    const newDesignation = `QA Lead ${Date.now().toString().slice(-4)}`;

    await usersPage.navigateToUsers();
    await usersPage.editUser(editUser.username, { designation: newDesignation });
    await usersPage.verifyUserInTable(editUser.username);
  });

  test('TC009: Should open a dialog or form when New User button is clicked', async ({ usersPage }) => {
    await usersPage.navigateToUsers();
    await usersPage.clickNewUser();
    await expect(
      usersPage.page.getByRole('dialog').or(usersPage.page.locator('[data-state="open"]')),
    ).toBeVisible({ timeout: 5000 });
  });

  test('TC010: USR-POS-001: Should display all users in a paginated table', async ({ usersPage }) => {
    await test.step('Navigate to Users page', async () => {
      await usersPage.navigateToUsers();
    });

    await test.step('Verify table is visible and contains at least one row', async () => {
      await usersPage.verifyTableVisible();
      const count = await usersPage.getRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC011: USR-POS-005: Should filter users when searching by name', async ({ usersPage }) => {
    await test.step('Navigate to Users page', async () => {
      await usersPage.navigateToUsers();
    });

    await test.step('Search for a user by partial name and verify results narrow', async () => {
      const before = await usersPage.getRowCount();
      await usersPage.searchUser('a');
      const after = await usersPage.getRowCount();
      expect(after).toBeGreaterThanOrEqual(0);
      expect(after).toBeLessThanOrEqual(before);
    });
  });
});