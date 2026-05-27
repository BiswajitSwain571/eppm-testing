import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class PortfoliosPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly newPortfolioButton: Locator;
  readonly portfolioCards: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.newPortfolioButton = page.locator('button', { hasText: 'New Portfolio' });
    this.portfolioCards = page.locator('a[href*="/portfolios/"]');
  }

  async navigateToPortfolios(): Promise<void> {
    await this.goto('/portfolios');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Portfolios');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Group related projects into portfolios');
  }

  async verifyNewPortfolioButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newPortfolioButton);
  }

  async verifyPortfolioCardsVisible(): Promise<void> {
    await this.verifyElementVisible(this.portfolioCards.first());
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewPortfolioButtonVisible();
    await this.verifyPortfolioCardsVisible();
  }

  async getPortfolioCount(): Promise<number> {
    return await this.portfolioCards.count();
  }

  async clickNewPortfolio(): Promise<void> {
    await this.click(this.newPortfolioButton);
    await this.page.waitForTimeout(500);
  }
}
