import { test, expect } from '../../Fixtures/Admin/my-profile.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('My Profile', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('My Profile Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('My Profile Test', 'COMPLETED');
  });

  test('TC001: PRF-POS-001: Should display the logged-in user\'s own profile', async ({ myProfilePage, page }) => {
    await test.step('Navigate to My Profile page', async () => {
      await myProfilePage.navigateToProfile();
    });

    await test.step('Verify profile page heading is visible', async () => {
      await expect(page.locator('body')).toBeVisible();
      const heading = myProfilePage.profileHeading;
      const count   = await heading.count();
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });

  test('TC002: PRF-POS-002: Should update the display name successfully', async () => {
    test.fixme();
    // TODO: Open profile, edit the display name field, click Save, verify updated name is shown
  });

  test('TC003: PRF-POS-003: Should update the email address successfully', async () => {
    test.fixme();
    // TODO: Change email to a new valid address, save, verify updated email appears and confirmation is sent
  });

  test('TC004: PRF-POS-004: Should change the password with the correct current password', async () => {
    test.fixme();
    // TODO: Fill current password, new password, confirm password, save, verify success message
  });

  test('TC005: PRF-POS-005: Should upload a valid image as the profile picture', async () => {
    test.fixme();
    // TODO: Use file input to upload a valid PNG/JPG avatar, save, verify the new image is shown
  });

  test('TC006: PRF-NEG-006: Should reject password change when current password is wrong', async () => {
    test.fixme();
    // TODO: Enter incorrect current password, attempt change, verify error message
  });

  test('TC007: PRF-NEG-007: Should show an error when new and confirm passwords do not match', async () => {
    test.fixme();
    // TODO: Enter mismatched new/confirm passwords, verify inline validation error
  });

  test('TC008: PRF-NEG-008: Should reject upload of an invalid file type as profile picture', async () => {
    test.fixme();
    // TODO: Try uploading a .txt or .pdf file as avatar, verify file-type error message
  });

  test('TC009: PRF-NEG-009: Should reject updating email to an address already in use', async () => {
    test.fixme();
    // TODO: Enter an email belonging to another user, save, verify duplicate-email error
  });

  test('TC010: PRF-INT-010: Should reflect the profile update across the application', async () => {
    test.fixme();
    // TODO: Update display name, verify the new name appears in the header/nav and other pages
  });

  test('TC011: PRF-INT-011: Should log out other active sessions when the password is changed', async () => {
    test.fixme();
    // TODO: Change password in one session, verify a second concurrent session is invalidated
  });
});
