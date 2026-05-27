import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class DashboardsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly strategicDashboardCard: Locator;
  readonly evmDashboardCard: Locator;
  readonly projectDashboardCard: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.strategicDashboardCard = page.locator('text=Strategic posture').first();
    this.evmDashboardCard = page.locator('text=Earned-value performance').first();
    this.projectDashboardCard = page.locator('text=RA-bill flow').first();
  }

  async navigateToDashboards(): Promise<void> {
    await this.goto('/dashboards');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Dashboards');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Five lenses on the same programme');
  }

  async verifyDashboardCardsVisible(): Promise<void> {
    await this.verifyElementVisible(this.strategicDashboardCard);
    await this.verifyElementVisible(this.evmDashboardCard);
    await this.verifyElementVisible(this.projectDashboardCard);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyDashboardCardsVisible();
  }
}
