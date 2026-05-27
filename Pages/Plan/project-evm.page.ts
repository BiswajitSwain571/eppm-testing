import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectEvmPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly evmTab: Locator;
  readonly basicValuesHeading: Locator;
  readonly performanceMetricsHeading: Locator;
  readonly completionMetricsHeading: Locator;
  readonly noHistoryMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.evmTab = page.locator('button:has-text("EVM")');
    this.basicValuesHeading = page.locator('h2:has-text("Basic Values"), h3:has-text("Basic Values"), div:has-text("Basic Values")').first();
    this.performanceMetricsHeading = page.locator('h2:has-text("Performance Metrics"), h3:has-text("Performance Metrics"), div:has-text("Performance Metrics")').first();
    this.completionMetricsHeading = page.locator('h2:has-text("Completion Metrics"), h3:has-text("Completion Metrics"), div:has-text("Completion Metrics")').first();
    this.noHistoryMessage = page.locator('div:has-text("No History"), p:has-text("No History")');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=evm`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyEvmTabActive(): Promise<void> {
    await this.verifyElementVisible(this.evmTab);
  }

  async verifyEvmSections(): Promise<void> {
    await this.verifyElementVisible(this.basicValuesHeading);
    await this.verifyElementVisible(this.performanceMetricsHeading);
    await this.verifyElementVisible(this.completionMetricsHeading);
  }
}
