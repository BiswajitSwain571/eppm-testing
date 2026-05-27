import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class RiskCategoriesPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly newTypeButton: Locator;
  readonly categoryList: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.newTypeButton = page.locator('button', { hasText: 'New Type' });
    this.categoryList = page.locator('[class*="category" i], [class*="list" i]').first();
  }

  async navigateToRiskCategories(): Promise<void> {
    await this.goto('/admin/risk-categories');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Risk Categories');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Hierarchical master of Risk Category Types');
  }

  async verifyNewTypeButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newTypeButton);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewTypeButtonVisible();
  }

  async clickNewType(): Promise<void> {
    await this.click(this.newTypeButton);
    await this.page.waitForTimeout(500);
  }
}
