import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class SettingsPage extends BasePage {
  // ── Page shell ────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Tabs ──────────────────────────────────────────────────────
  readonly globalSettingsTab: Locator;
  readonly currenciesTab: Locator;
  readonly aiProvidersTab: Locator;
  readonly themesTab: Locator;

  // ── Global Settings tab ───────────────────────────────────────
  readonly settingsDescription: Locator;
  readonly formInputs: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly successToast: Locator;
  readonly errorToast: Locator;

  // ── Currencies tab ────────────────────────────────────────────
  readonly currenciesTable: Locator;
  readonly currencyTableRows: Locator;
  readonly currencyTableHeaders: Locator;
  readonly addCurrencyButton: Locator;
  readonly currencyCodeInput: Locator;
  readonly currencyNameInput: Locator;
  readonly currencySymbolInput: Locator;
  readonly currencyExchangeRateInput: Locator;
  readonly currencyFormSaveButton: Locator;
  readonly currencyFormCancelButton: Locator;
  readonly currencyDeleteButton: Locator;
  readonly currencyEditButton: Locator;

  // ── AI Providers tab ──────────────────────────────────────────
  readonly aiProvidersContainer: Locator;
  readonly aiProviderCards: Locator;
  readonly aiApiKeyInput: Locator;
  readonly aiProviderToggle: Locator;
  readonly aiProviderSaveButton: Locator;
  readonly aiProviderName: Locator;

  // ── Themes tab ────────────────────────────────────────────────
  readonly themeOptions: Locator;
  readonly lightThemeOption: Locator;
  readonly darkThemeOption: Locator;
  readonly systemThemeOption: Locator;

  constructor(page: Page) {
    super(page);

    // Page shell
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();

    // Tabs
    this.globalSettingsTab = page.locator('button', { hasText: 'Global Settings' });
    this.currenciesTab = page.locator('button', { hasText: 'Currencies' });
    this.aiProvidersTab = page.locator('button', { hasText: 'AI Providers' });
    this.themesTab = page.locator('button', { hasText: 'Themes' });

    // Global Settings
    this.settingsDescription = page.locator('p:has-text("Manage global configuration")');
    this.formInputs = page.locator('input');
    this.saveButton = page.locator('button', { hasText: 'Save' });
    this.cancelButton = page.locator('button', { hasText: 'Cancel' });
    this.successToast = page.locator('[role="alert"]').filter({ hasText: /saved|success/i });
    this.errorToast = page.locator('[role="alert"]').filter({ hasText: /error|failed/i });

    // Currencies
    this.currenciesTable = page.locator('table');
    this.currencyTableRows = page.locator('table tbody tr');
    this.currencyTableHeaders = page.locator('table thead th');
    this.addCurrencyButton = page.locator('button', { hasText: /add currency/i });
    this.currencyCodeInput = page.locator('input[name="code"], input[placeholder*="code" i]');
    this.currencyNameInput = page.locator('input[name="name"], input[placeholder*="name" i]');
    this.currencySymbolInput = page.locator('input[name="symbol"], input[placeholder*="symbol" i]');
    this.currencyExchangeRateInput = page.locator('input[name="exchangeRate"], input[placeholder*="rate" i]');
    this.currencyFormSaveButton = page.locator('button', { hasText: /^save$|^add$/i });
    this.currencyFormCancelButton = page.locator('button', { hasText: /^cancel$/i });
    this.currencyDeleteButton = page.locator('button[aria-label="Delete"], button:has-text("Delete")');
    this.currencyEditButton = page.locator('button[aria-label="Edit"], button:has-text("Edit")');

    // AI Providers
    this.aiProvidersContainer = page.locator('[data-testid="ai-providers-list"], .ai-providers-list, [class*="provider"]');
    this.aiProviderCards = page.locator('[data-testid="ai-provider-card"], [class*="provider-card"]');
    this.aiApiKeyInput = page.locator('input[name="apiKey"], input[type="password"], input[placeholder*="API key" i]');
    this.aiProviderToggle = page.locator('[role="switch"]').first();
    this.aiProviderSaveButton = page.locator('button', { hasText: /save|update/i });
    this.aiProviderName = page.locator('[data-testid="provider-name"], [class*="provider-name"]');

    // Themes
    this.themeOptions = page.locator('[data-testid="theme-option"], [class*="theme-option"], [class*="theme-card"]');
    this.lightThemeOption = page.locator('[data-value="light"], button:has-text("Light"), label:has-text("Light")');
    this.darkThemeOption = page.locator('[data-value="dark"], button:has-text("Dark"), label:has-text("Dark")');
    this.systemThemeOption = page.locator('[data-value="system"], button:has-text("System"), label:has-text("System")');
  }

  // ── Navigation ────────────────────────────────────────────────
  async navigateToSettings(): Promise<void> {
    await this.goto('/admin/settings');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Tab clicks ────────────────────────────────────────────────
  async clickGlobalSettingsTab(): Promise<void> {
    await this.click(this.globalSettingsTab);
    await this.page.waitForTimeout(500);
  }

  async clickCurrenciesTab(): Promise<void> {
    await this.click(this.currenciesTab);
    await this.page.waitForTimeout(500);
  }

  async clickAIProvidersTab(): Promise<void> {
    await this.click(this.aiProvidersTab);
    await this.page.waitForTimeout(500);
  }

  async clickThemesTab(): Promise<void> {
    await this.click(this.themesTab);
    await this.page.waitForTimeout(500);
  }

  // ── Page-level verifications ──────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Settings');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Configure global settings for your EPPM system');
  }

  async verifyTabsVisible(): Promise<void> {
    await this.verifyElementVisible(this.globalSettingsTab);
    await this.verifyElementVisible(this.currenciesTab);
    await this.verifyElementVisible(this.aiProvidersTab);
    await this.verifyElementVisible(this.themesTab);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyTabsVisible();
    await this.verifySettingsDescriptionVisible();
    await this.verifyFormInputsPresent();
  }

  // ── Global Settings tab ───────────────────────────────────────
  async verifySettingsDescriptionVisible(): Promise<void> {
    await this.verifyElementVisible(this.settingsDescription);
  }

  async verifyFormInputsPresent(): Promise<void> {
    const count = await this.formInputs.count();
    const { expect } = await import('@playwright/test');
    expect(count).toBeGreaterThan(0);
  }

  async verifySaveButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.saveButton);
  }

  async verifyCancelButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.cancelButton);
  }

  async clickSave(): Promise<void> {
    await this.click(this.saveButton);
  }

  async clickCancel(): Promise<void> {
    await this.click(this.cancelButton);
  }

  async verifySuccessToast(): Promise<void> {
    await this.verifyElementVisible(this.successToast);
  }

  async verifyErrorToast(): Promise<void> {
    await this.verifyElementVisible(this.errorToast);
  }

  // ── Currencies tab ────────────────────────────────────────────
  async verifyCurrenciesTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.currenciesTable);
  }

  async verifyCurrencyTableHeaders(expectedHeaders: string[]): Promise<void> {
    const { expect } = await import('@playwright/test');
    for (const header of expectedHeaders) {
      await expect(this.currencyTableHeaders.filter({ hasText: header })).toBeVisible();
    }
  }

  async getCurrencyRowCount(): Promise<number> {
    return await this.currencyTableRows.count();
  }

  async verifyAddCurrencyButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.addCurrencyButton);
  }

  async clickAddCurrency(): Promise<void> {
    await this.click(this.addCurrencyButton);
    await this.page.waitForTimeout(300);
  }

  async fillCurrencyForm(code: string, name: string, symbol: string, rate: string): Promise<void> {
    await this.fill(this.currencyCodeInput, code);
    await this.fill(this.currencyNameInput, name);
    await this.fill(this.currencySymbolInput, symbol);
    await this.fill(this.currencyExchangeRateInput, rate);
  }

  async saveCurrencyForm(): Promise<void> {
    await this.click(this.currencyFormSaveButton);
    await this.page.waitForTimeout(500);
  }

  async cancelCurrencyForm(): Promise<void> {
    await this.click(this.currencyFormCancelButton);
    await this.page.waitForTimeout(300);
  }

  async clickEditCurrencyRow(rowIndex: number): Promise<void> {
    await this.currencyTableRows.nth(rowIndex).locator('button[aria-label="Edit"], button:has-text("Edit")').click();
    await this.page.waitForTimeout(300);
  }

  async clickDeleteCurrencyRow(rowIndex: number): Promise<void> {
    await this.currencyTableRows.nth(rowIndex).locator('button[aria-label="Delete"], button:has-text("Delete")').click();
    await this.page.waitForTimeout(300);
  }

  async verifyCurrencyRowExists(currencyName: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.currencyTableRows.filter({ hasText: currencyName })).toBeVisible();
  }

  async verifyCurrencyRowAbsent(currencyName: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.currencyTableRows.filter({ hasText: currencyName })).not.toBeVisible();
  }

  // ── AI Providers tab ──────────────────────────────────────────
  async verifyAIProvidersContainerVisible(): Promise<void> {
    await this.verifyElementVisible(this.aiProvidersContainer);
  }

  async getAIProviderCount(): Promise<number> {
    return await this.aiProviderCards.count();
  }

  async verifyAIProviderCardVisible(providerName: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.page.locator(`[class*="provider"]`).filter({ hasText: providerName })).toBeVisible();
  }

  async fillApiKey(key: string): Promise<void> {
    await this.fill(this.aiApiKeyInput, key);
  }

  async toggleAIProvider(): Promise<void> {
    await this.aiProviderToggle.click();
    await this.page.waitForTimeout(300);
  }

  async saveAIProvider(): Promise<void> {
    await this.click(this.aiProviderSaveButton);
    await this.page.waitForTimeout(500);
  }

  async verifyAIProviderToggleState(expectedState: boolean): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.aiProviderToggle).toHaveAttribute('aria-checked', String(expectedState));
  }

  // ── Themes tab ────────────────────────────────────────────────
  async verifyThemeOptionsVisible(): Promise<void> {
    await this.verifyElementVisible(this.lightThemeOption);
    await this.verifyElementVisible(this.darkThemeOption);
  }

  async verifyAllThemeOptionsVisible(): Promise<void> {
    await this.verifyElementVisible(this.lightThemeOption);
    await this.verifyElementVisible(this.darkThemeOption);
    await this.verifyElementVisible(this.systemThemeOption);
  }

  async selectLightTheme(): Promise<void> {
    await this.click(this.lightThemeOption);
    await this.page.waitForTimeout(300);
  }

  async selectDarkTheme(): Promise<void> {
    await this.click(this.darkThemeOption);
    await this.page.waitForTimeout(300);
  }

  async selectSystemTheme(): Promise<void> {
    await this.click(this.systemThemeOption);
    await this.page.waitForTimeout(300);
  }

  async verifyThemeSelected(theme: 'light' | 'dark' | 'system'): Promise<void> {
    const { expect } = await import('@playwright/test');
    const selector = this.page.locator(
      `[data-value="${theme}"][aria-selected="true"], [data-value="${theme}"][data-active="true"], [data-value="${theme}"].active`
    );
    await expect(selector).toBeVisible();
  }
}
