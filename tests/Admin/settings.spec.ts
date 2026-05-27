import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — Settings', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Settings Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Settings Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Settings page and verify URL', async ({ settingsPage, page }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify URL contains /admin/settings', async () => {
      await expect(page).toHaveURL(/.*\/admin\/settings/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify page heading is "Settings"', async () => {
      await settingsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Configure global settings for your EPPM system"', async () => {
      await settingsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display Global Settings and Currencies tabs', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify both tabs are visible', async () => {
      await settingsPage.verifyTabsVisible();
    });
  });

  test('TC004: Should display settings description text', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify settings description about global configuration is visible', async () => {
      await settingsPage.verifySettingsDescriptionVisible();
    });
  });

  test('TC005: Should display form input fields on Settings page', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify form inputs are present for global settings', async () => {
      await settingsPage.verifyFormInputsPresent();
    });
  });

  test('TC006: Should verify tabs match test data', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify each tab from test data is present', async () => {
      const { tabs } = getEnvData(adminData.settings);
      for (const tab of tabs) {
        await settingsPage.verifyElementVisible(settingsPage.page.locator(`button:has-text("${tab}")`));
      }
    });
  });

  test('TC007: Should verify all Settings page elements are present', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Verify all page elements: heading, subtitle, tabs, description and form inputs', async () => {
      await settingsPage.verifyAllPageElements();
    });
  });

  test('TC008: SET-POS-002: Should save updated application settings', async () => {
    test.fixme();
    // TODO: Change a setting value, click Save, verify confirmation toast and persisted value on reload
  });

  test('TC009: SET-POS-003: Should toggle email notification setting on and off', async () => {
    test.fixme();
    // TODO: Locate email notification toggle, flip it, save, reload and verify state persists
  });

  test('TC010: SET-POS-004: Should change and save the date/time format', async () => {
    test.fixme();
    // TODO: Select a different date/time format from the dropdown, save and verify throughout the app
  });

  test('TC011: SET-NEG-005: Should show a validation error when a required field is cleared', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Clear a required field and attempt to save', async () => {
      test.fixme();
      // TODO: Identify required field, clear its value, submit, verify inline error message
    });
  });

  test('TC012: SET-NEG-006: Should deny non-admin access to system settings', async () => {
    test.fixme();
    // TODO: Login as non-admin user, navigate to /admin/settings, verify access denied or redirect
  });

  test('TC013: SET-NEG-007: Should show a validation error for alphabetic input in a numeric field', async ({ settingsPage }) => {
    await test.step('Navigate to Settings page', async () => {
      await settingsPage.navigateToSettings();
    });

    await test.step('Enter letters in a numeric field and verify error', async () => {
      test.fixme();
      // TODO: Locate a numeric settings field, enter "abc", verify inline validation error
    });
  });

  test('TC014: SET-INT-008: Should persist updated settings after logout and re-login', async () => {
    test.fixme();
    // TODO: Change a setting, logout, login again, verify the setting value is retained
  });

  test('TC015: SET-INT-009: Should apply a global settings change to all users', async () => {
    test.fixme();
    // TODO: Integration — change a global setting, verify the change is visible in a second user session
  });

  test('TC016: SET-INT-010: Should reflect timezone setting in scheduled event timestamps', async () => {
    test.fixme();
    // TODO: Change timezone setting and verify scheduled event timestamps update accordingly
  });
});
