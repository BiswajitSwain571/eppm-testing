import { test, expect } from '../../Fixtures/Admin/profiles.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import profilesData from '../../Test-data/Admin/profiles.data.json';

test.describe('Admin — Profiles', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Profiles Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Profiles Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Profiles page and verify all page elements', async ({ profilesPage, page }) => {
    const { tableHeaders } = getEnvData(profilesData);

    await test.step('Navigate to Profiles page', async () => {
      await profilesPage.navigateToProfiles();
    });

    await test.step('Verify URL contains /admin/profiles', async () => {
      await expect(page).toHaveURL(/.*\/admin\/profiles/);
    });

    await test.step('Verify page heading is "Permission Profiles"', async () => {
      await profilesPage.verifyPageHeading();
    });

    await test.step('Verify subtitle text is correct', async () => {
      await profilesPage.verifyPageSubtitle();
    });

    await test.step('Verify breadcrumb shows Home and Admin links', async () => {
      await profilesPage.verifyBreadcrumbVisible();
    });

    await test.step('Verify New Profile link is visible', async () => {
      await profilesPage.verifyNewProfileLinkVisible();
    });

    await test.step('Verify search input is visible', async () => {
      await profilesPage.verifySearchInputVisible();
    });

    await test.step('Verify table is visible', async () => {
      await profilesPage.verifyTableVisible();
    });

    await test.step('Verify all table column headers are present', async () => {
      for (const header of tableHeaders) {
        await profilesPage.verifyElementVisible(profilesPage.tableHeaders.filter({ hasText: header }));
      }
    });

    await test.step('Verify row count text is visible', async () => {
      await profilesPage.verifyRowCountVisible();
    });

    await test.step('Verify at least one profile row exists', async () => {
      const count = await profilesPage.getTableRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC002: Should navigate to New Profile form when New Profile is clicked', async ({ profilesPage, page }) => {
    await test.step('Navigate to Profiles page', async () => {
      await profilesPage.navigateToProfiles();
    });

    await test.step('Click the New Profile link', async () => {
      await profilesPage.clickNewProfileLink();
    });

    await test.step('Verify URL navigated to /admin/profiles/new', async () => {
      await expect(page).toHaveURL(/.*\/admin\/profiles\/new/);
    });

    await test.step('Verify New Profile form heading is visible', async () => {
      await profilesPage.verifyElementVisible(page.locator('h1', { hasText: 'New Profile' }));
    });

    await test.step('Verify all form fields are visible', async () => {
      await profilesPage.verifyFormFields();
    });
  });

  test('TC003: Should return to Profiles list when Cancel is clicked on New Profile form', async ({ profilesPage, page }) => {
    await test.step('Navigate to New Profile page', async () => {
      await profilesPage.navigateToNewProfilePage();
    });

    await test.step('Verify form is open', async () => {
      await expect(page).toHaveURL(/.*\/admin\/profiles\/new/);
    });

    await test.step('Click Cancel button', async () => {
      await profilesPage.cancelProfileForm();
    });

    await test.step('Verify redirected back to Profiles list', async () => {
      await expect(page).toHaveURL(/.*\/admin\/profiles$/);
    });

    await test.step('Verify Profiles page heading is visible', async () => {
      await profilesPage.verifyPageHeading();
    });
  });

  test('TC004: Should create a new custom profile and verify it appears in the table', async ({ profilesPage }) => {
    const { newProfile } = getEnvData(profilesData);
    const uniqueCode = `${newProfile.code}_${Date.now().toString().slice(-6)}`;

    await test.step('Create a new profile with code, name, description, and legacy role', async () => {
      await profilesPage.createProfile({
        code: uniqueCode,
        name: newProfile.name,
        description: newProfile.description,
        mapsToRole: newProfile.mapsToRole,
      });
    });

    await test.step(`Verify profile row with code "${uniqueCode}" appears in the table`, async () => {
      await profilesPage.verifyProfileInTable(uniqueCode);
    });
  });

  test('TC005: Should edit a custom profile name and verify the updated name appears in the table', async ({ profilesPage }) => {
    const { newProfile } = getEnvData(profilesData);
    const uniqueCode = `${newProfile.code}_${Date.now().toString().slice(-6)}`;

    await test.step('Create a new profile to edit', async () => {
      await profilesPage.createProfile({
        code: uniqueCode,
        name: newProfile.name,
        description: newProfile.description,
        mapsToRole: newProfile.mapsToRole,
      });
    });

    await test.step(`Verify profile row with code "${uniqueCode}" appears in the table`, async () => {
      await profilesPage.verifyProfileInTable(uniqueCode);
    });

    await test.step(`Edit the profile name to "${newProfile.updatedName}"`, async () => {
      await profilesPage.editProfile(uniqueCode, { name: newProfile.updatedName });
    });

    await test.step(`Verify the row for "${uniqueCode}" now shows the updated name`, async () => {
      await profilesPage.verifyProfileInTable(uniqueCode);
      await expect(profilesPage.getProfileRow(uniqueCode)).toContainText(newProfile.updatedName);
    });
  });

  test('TC006: Should delete a custom profile and verify it is removed from the table', async ({ profilesPage }) => {
    const { newProfile } = getEnvData(profilesData);
    const uniqueCode = `${newProfile.code}_${Date.now().toString().slice(-6)}`;

    await test.step('Create a new profile to delete', async () => {
      await profilesPage.createProfile({
        code: uniqueCode,
        name: newProfile.name,
        description: newProfile.description,
        mapsToRole: newProfile.mapsToRole,
      });
    });

    await test.step(`Verify profile row with code "${uniqueCode}" is visible in the table`, async () => {
      await profilesPage.verifyProfileInTable(uniqueCode);
    });

    await test.step('Delete the custom profile', async () => {
      await profilesPage.deleteProfile(uniqueCode);
    });

    await test.step(`Verify profile row with code "${uniqueCode}" is no longer in the table`, async () => {
      await profilesPage.verifyProfileNotInTable(uniqueCode);
    });
  });

  test('TC007: Should have Delete button disabled for system default profiles', async ({ profilesPage }) => {
    const { systemProfile } = getEnvData(profilesData);

    await test.step('Navigate to Profiles page', async () => {
      await profilesPage.navigateToProfiles();
    });

    await test.step(`Verify Delete button is disabled for system profile "${systemProfile}"`, async () => {
      await profilesPage.verifyDeleteButtonDisabled(systemProfile);
    });

  });

  test('TC008: RLS-POS-001: Should display all profiles in the table', async ({ profilesPage }) => {
    await test.step('Navigate to Profiles page', async () => {
      await profilesPage.navigateToProfiles();
    });

    await test.step('Verify table is visible and contains at least one profile', async () => {
      await profilesPage.verifyTableVisible();
      const count = await profilesPage.getTableRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC009: RLS-POS-003: Should edit permissions on an existing profile', async () => {
    test.fixme();
    // TODO: Open edit for a custom profile, toggle a permission, save and verify the change persists
  });

  test('TC010: RLS-POS-004: Should delete a profile that is not assigned to any user', async () => {
    test.fixme();
    // TODO: Requires a profile with zero assigned users available in the test environment
  });

  test('TC011: RLS-NEG-006: Should prevent deletion of a profile that is assigned to active users', async () => {
    test.fixme();
    // TODO: Requires a profile with at least one active user; verify delete is blocked
  });

  test('TC012: RLS-INT-009: Should reflect permission changes immediately for the affected user', async () => {
    test.fixme();
    // TODO: Integration — change a permission, verify the affected user's access updates without re-login
  });

  test('TC013: RLS-NEG-011: Should keep Delete disabled for the Super Admin profile', async ({ profilesPage }) => {
    await test.step('Navigate to Profiles page', async () => {
      await profilesPage.navigateToProfiles();
    });

    await test.step('Verify Delete button is disabled for Super Admin', async () => {
      await profilesPage.verifyDeleteButtonDisabled('Super Admin');
    });
  });
});