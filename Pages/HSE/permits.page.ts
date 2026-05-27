import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class PermitsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();
  }

  async navigateToPermits(): Promise<void> {
    await this.goto('/permits');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Workers Permit Dashboard');
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
  }
}
