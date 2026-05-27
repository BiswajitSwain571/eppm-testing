import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class RiskLibraryPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly newRiskTemplateButton: Locator;
  readonly searchInput: Locator;
  readonly industrySelect: Locator;
  readonly typeSelect: Locator;
  readonly sortSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.newRiskTemplateButton = page.locator('button:has-text("New Risk Template")');
    this.searchInput = page.locator('input[placeholder="Search by code, title, category, mitigation…"]');
    this.industrySelect = page.locator('select').nth(0);
    this.typeSelect = page.locator('select').nth(1);
    this.sortSelect = page.locator('select').nth(2);
  }

  async navigateToRiskLibrary(): Promise<void> {
    await this.goto('/admin/risk-library');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Risk Library');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Curated, reusable risks');
  }

  async verifyNewRiskTemplateButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newRiskTemplateButton);
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyFilterSelectsVisible(): Promise<void> {
    await this.verifyElementVisible(this.industrySelect);
    await this.verifyElementVisible(this.typeSelect);
    await this.verifyElementVisible(this.sortSelect);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewRiskTemplateButtonVisible();
    await this.verifySearchInputVisible();
    await this.verifyFilterSelectsVisible();
  }

  async searchRisk(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async filterByIndustry(value: string): Promise<void> {
    await this.selectOption(this.industrySelect, value);
    await this.page.waitForTimeout(500);
  }
}
