import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class SettingsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly globalSettingsTab: Locator;
  readonly currenciesTab: Locator;
  readonly aiProvidersTab: Locator;
  readonly settingsDescription: Locator;
  readonly formInputs: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.globalSettingsTab = page.locator('button', { hasText: 'Global Settings' });
    this.currenciesTab = page.locator('button', { hasText: 'Currencies' });
    this.aiProvidersTab = page.locator('button', { hasText: 'AI Providers' });
    this.settingsDescription = page.locator('p:has-text("Manage global configuration")');
    this.formInputs = page.locator('input');
  }

  async navigateToSettings(): Promise<void> {
    await this.goto('/admin/settings');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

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
  }

  async clickAIProvidersTab(): Promise<void> {
    await this.click(this.aiProvidersTab);
    await this.page.waitForTimeout(500);
  }

  async verifySettingsDescriptionVisible(): Promise<void> {
    await this.verifyElementVisible(this.settingsDescription);
  }

  async verifyFormInputsPresent(): Promise<void> {
    const count = await this.formInputs.count();
    const { expect } = await import('@playwright/test');
    expect(count).toBeGreaterThan(0);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyTabsVisible();
    await this.verifySettingsDescriptionVisible();
    await this.verifyFormInputsPresent();
  }

  async clickGlobalSettingsTab(): Promise<void> {
    await this.click(this.globalSettingsTab);
    await this.page.waitForTimeout(500);
  }

  async clickCurrenciesTab(): Promise<void> {
    await this.click(this.currenciesTab);
    await this.page.waitForTimeout(500);
  }
}
