import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class RiskScoringMatrixPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly projectSelect: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.projectSelect = page.locator('select').first();
  }

  async navigateToRiskScoringMatrix(): Promise<void> {
    await this.goto('/admin/risk-scoring-matrix');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Risk Scoring Matrix');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Configure the Probability × Impact scoring matrix');
  }

  async verifyProjectSelectVisible(): Promise<void> {
    await this.verifyElementVisible(this.projectSelect);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyProjectSelectVisible();
  }

  async selectProject(value: string): Promise<void> {
    await this.selectOption(this.projectSelect, value);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }
}
