import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import adminData from '../../Test-data/Admin/admin.data.json';

test.describe('Admin — Settings', () => {
  test.beforeEach(async ({ settingsPage }) => {
    Logger.testStart('Settings Test');
    await settingsPage.navigateToSettings();
  });

  test.afterEach(async () => {
    Logger.testEnd('Settings Test', 'COMPLETED');
  });

  // ── Page shell ───────────────────────────────────────────────
  test('TC001: Should navigate to Settings page and verify URL', async ({ page }) => {
    await test.step('Verify URL contains /admin/settings', async () => {
      await expect(page).toHaveURL(/.*\/admin\/settings/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ settingsPage }) => {
    await test.step('Verify page heading is "Settings"', async () => {
      await settingsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle text', async () => {
      await settingsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display all four tabs', async ({ settingsPage }) => {
    await test.step('Verify all four tabs are visible', async () => {
      await settingsPage.verifyTabsVisible();
    });
  });

  test('TC004: Should verify tabs match test data', async ({ settingsPage }) => {
    await test.step('Verify each tab from test data is present', async () => {
      const { tabs } = getEnvData(adminData.settings);
      for (const tab of tabs) {
        await settingsPage.verifyElementVisible(settingsPage.page.locator(`button:has-text("${tab}")`));
      }
    });
  });

  test('TC005: Should verify all page-level elements are present', async ({ settingsPage }) => {
    await test.step('Verify heading, subtitle, tabs, description and form inputs', async () => {
      await settingsPage.verifyAllPageElements();
    });
  });

  // ── Global Settings tab ──────────────────────────────────────
  test('TC006: Should display settings description on Global Settings tab', async ({ settingsPage }) => {
    await test.step('Click Global Settings tab', async () => {
      await settingsPage.clickGlobalSettingsTab();
    });

    await test.step('Verify settings description is visible', async () => {
      await settingsPage.verifySettingsDescriptionVisible();
    });
  });

  test('TC007: Should display form input fields on Global Settings tab', async ({ settingsPage }) => {
    await test.step('Click Global Settings tab', async () => {
      await settingsPage.clickGlobalSettingsTab();
    });

    await test.step('Verify form inputs are present', async () => {
      await settingsPage.verifyFormInputsPresent();
    });
  });

  test('TC008: Should display Save and Cancel buttons on Global Settings tab', async ({ settingsPage }) => {
    await test.step('Click Global Settings tab', async () => {
      await settingsPage.clickGlobalSettingsTab();
    });

    await test.step('Verify Save button is visible', async () => {
      await settingsPage.verifySaveButtonVisible();
    });

    await test.step('Verify Cancel button is visible', async () => {
      await settingsPage.verifyCancelButtonVisible();
    });
  });

  test('TC009: SET-POS-002: Should save updated application settings', async () => {
    test.fixme();
    // TODO: Change a setting value, click Save, verify success toast and persisted value on reload
  });

  test('TC010: SET-POS-003: Should toggle email notification setting on and off', async () => {
    test.fixme();
    // TODO: Locate email notification toggle, flip it, save, reload and verify state persists
  });

  test('TC011: SET-POS-004: Should change and save the date/time format', async () => {
    test.fixme();
    // TODO: Select a different date/time format from the dropdown, save and verify throughout the app
  });

  test('TC012: SET-NEG-005: Should show a validation error when a required field is cleared', async ({ settingsPage }) => {
    await test.step('Click Global Settings tab', async () => {
      await settingsPage.clickGlobalSettingsTab();
    });

    await test.step('Clear a required field and attempt to save', async () => {
      test.fixme();
      // TODO: Identify required field, clear its value, submit, verify inline error message
    });
  });

  test('TC013: SET-NEG-006: Should deny non-admin access to system settings', async () => {
    test.fixme();
    // TODO: Login as non-admin user, navigate to /admin/settings, verify access denied or redirect
  });

  test('TC014: SET-NEG-007: Should show a validation error for alphabetic input in a numeric field', async ({ settingsPage }) => {
    await test.step('Click Global Settings tab', async () => {
      await settingsPage.clickGlobalSettingsTab();
    });

    await test.step('Enter letters in a numeric field and verify error', async () => {
      test.fixme();
      // TODO: Locate a numeric settings field, enter "abc", verify inline validation error
    });
  });

  test('TC015: SET-INT-008: Should persist updated settings after logout and re-login', async () => {
    test.fixme();
    // TODO: Change a setting, logout, login again, verify the setting value is retained
  });

  test('TC016: SET-INT-009: Should apply a global settings change to all users', async () => {
    test.fixme();
    // TODO: Integration — change a global setting, verify the change is visible in a second user session
  });

  test('TC017: SET-INT-010: Should reflect timezone setting in scheduled event timestamps', async () => {
    test.fixme();
    // TODO: Change timezone setting and verify scheduled event timestamps update accordingly
  });

  // ── Currencies tab ───────────────────────────────────────────
  test('TC018: Should navigate to Currencies tab and display the currencies table', async ({ settingsPage }) => {
    await test.step('Click Currencies tab', async () => {
      await settingsPage.clickCurrenciesTab();
    });

    await test.step('Verify currencies table is visible', async () => {
      await settingsPage.verifyCurrenciesTableVisible();
    });
  });

  test('TC019: Should display correct table headers on Currencies tab', async ({ settingsPage }) => {
    await test.step('Click Currencies tab', async () => {
      await settingsPage.clickCurrenciesTab();
    });

    await test.step('Verify table headers match test data', async () => {
      const { currencyTableHeaders } = getEnvData(adminData.settings);
      await settingsPage.verifyCurrencyTableHeaders(currencyTableHeaders);
    });
  });

  test('TC020: Should display Add Currency button on Currencies tab', async ({ settingsPage }) => {
    await test.step('Click Currencies tab', async () => {
      await settingsPage.clickCurrenciesTab();
    });

    await test.step('Verify Add Currency button is visible', async () => {
      await settingsPage.verifyAddCurrencyButtonVisible();
    });
  });

  test('TC021: Should show currency form when Add Currency is clicked', async ({ settingsPage }) => {
    await test.step('Click Currencies tab', async () => {
      await settingsPage.clickCurrenciesTab();
    });

    await test.step('Click Add Currency button', async () => {
      await settingsPage.clickAddCurrency();
    });

    await test.step('Verify currency form inputs are visible', async () => {
      await settingsPage.verifyElementVisible(settingsPage.currencyCodeInput);
      await settingsPage.verifyElementVisible(settingsPage.currencyNameInput);
      await settingsPage.verifyElementVisible(settingsPage.currencySymbolInput);
      await settingsPage.verifyElementVisible(settingsPage.currencyExchangeRateInput);
    });
  });

  test('TC022: CUR-POS-001: Should add a new currency and verify it appears in the table', async () => {
    test.fixme();
    // TODO: Click Add Currency, fill form with test data, save and verify row appears in table
  });

  test('TC023: CUR-POS-002: Should edit an existing currency and verify the update', async () => {
    test.fixme();
    // TODO: Click Edit on an existing row, update a field, save and verify the updated value
  });

  test('TC024: CUR-POS-003: Should delete a currency and verify it is removed from the table', async () => {
    test.fixme();
    // TODO: Click Delete on a row, confirm the dialog, verify the row is no longer present
  });

  test('TC025: CUR-NEG-004: Should show validation error when adding currency with empty required fields', async ({ settingsPage }) => {
    await test.step('Click Currencies tab', async () => {
      await settingsPage.clickCurrenciesTab();
    });

    await test.step('Open Add Currency form and submit empty', async () => {
      test.fixme();
      // TODO: Open form, leave required fields blank, click Save, verify inline validation errors
    });
  });

  test('TC026: CUR-NEG-005: Should show validation error for duplicate currency code', async () => {
    test.fixme();
    // TODO: Add a currency with a code that already exists and verify duplicate error
  });

  // ── AI Providers tab ─────────────────────────────────────────
  test('TC027: Should navigate to AI Providers tab and display provider content', async ({ settingsPage }) => {
    await test.step('Click AI Providers tab', async () => {
      await settingsPage.clickAIProvidersTab();
    });

    await test.step('Verify AI providers container is visible', async () => {
      await settingsPage.verifyAIProvidersContainerVisible();
    });
  });

  test('TC028: Should display at least one AI provider card', async ({ settingsPage }) => {
    await test.step('Click AI Providers tab', async () => {
      await settingsPage.clickAIProvidersTab();
    });

    await test.step('Verify at least one provider card is present', async () => {
      const { expect } = await import('@playwright/test');
      const count = await settingsPage.getAIProviderCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  test('TC029: Should display API key input on AI Providers tab', async ({ settingsPage }) => {
    await test.step('Click AI Providers tab', async () => {
      await settingsPage.clickAIProvidersTab();
    });

    await test.step('Verify API key input is visible', async () => {
      await settingsPage.verifyElementVisible(settingsPage.aiApiKeyInput);
    });
  });

  test('TC030: Should display enable/disable toggle for AI provider', async ({ settingsPage }) => {
    await test.step('Click AI Providers tab', async () => {
      await settingsPage.clickAIProvidersTab();
    });

    await test.step('Verify provider toggle is visible', async () => {
      await settingsPage.verifyElementVisible(settingsPage.aiProviderToggle);
    });
  });

  test('TC031: AI-POS-001: Should save a valid API key for an AI provider', async () => {
    test.fixme();
    // TODO: Enter a valid API key, click Save, verify success toast and key is masked/saved
  });

  test('TC032: AI-POS-002: Should enable an AI provider using the toggle', async () => {
    test.fixme();
    // TODO: Toggle the provider on, verify toggle state changes and save is successful
  });

  test('TC033: AI-NEG-003: Should show an error when an invalid API key is saved', async () => {
    test.fixme();
    // TODO: Enter an invalid/blank API key, click Save, verify inline or toast error
  });

  // ── Themes tab ───────────────────────────────────────────────
  test('TC034: Should navigate to Themes tab and display theme options', async ({ settingsPage }) => {
    await test.step('Click Themes tab', async () => {
      await settingsPage.clickThemesTab();
    });

    await test.step('Verify Light and Dark theme options are visible', async () => {
      await settingsPage.verifyThemeOptionsVisible();
    });
  });

  test('TC035: Should display all three theme options (Light, Dark, System)', async ({ settingsPage }) => {
    await test.step('Click Themes tab', async () => {
      await settingsPage.clickThemesTab();
    });

    await test.step('Verify Light, Dark and System theme options are all visible', async () => {
      await settingsPage.verifyAllThemeOptionsVisible();
    });
  });

  test('TC036: THM-POS-001: Should select Light theme and verify it is marked as active', async ({ settingsPage }) => {
    await test.step('Click Themes tab', async () => {
      await settingsPage.clickThemesTab();
    });

    await test.step('Click Light theme option', async () => {
      await settingsPage.selectLightTheme();
    });

    await test.step('Verify Light theme is marked as selected', async () => {
      await settingsPage.verifyThemeSelected('light');
    });
  });

  test('TC037: THM-POS-002: Should select Dark theme and verify it is marked as active', async ({ settingsPage }) => {
    await test.step('Click Themes tab', async () => {
      await settingsPage.clickThemesTab();
    });

    await test.step('Click Dark theme option', async () => {
      await settingsPage.selectDarkTheme();
    });

    await test.step('Verify Dark theme is marked as selected', async () => {
      await settingsPage.verifyThemeSelected('dark');
    });
  });

  test('TC038: THM-POS-003: Should select System theme and verify it is marked as active', async ({ settingsPage }) => {
    await test.step('Click Themes tab', async () => {
      await settingsPage.clickThemesTab();
    });

    await test.step('Click System theme option', async () => {
      await settingsPage.selectSystemTheme();
    });

    await test.step('Verify System theme is marked as selected', async () => {
      await settingsPage.verifyThemeSelected('system');
    });
  });

  test('TC039: THM-INT-004: Should persist selected theme after page reload', async () => {
    test.fixme();
    // TODO: Select Dark theme, reload the page, verify Dark theme is still selected
  });

  test('TC040: THM-INT-005: Should persist selected theme after logout and re-login', async () => {
    test.fixme();
    // TODO: Select a theme, logout, login again, verify the same theme is still active
  });
});
