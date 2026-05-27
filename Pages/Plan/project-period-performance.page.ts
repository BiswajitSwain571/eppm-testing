import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectPeriodPerformancePage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly periodPerformanceTab: Locator;
  readonly periodTable: Locator;
  readonly periodTableRows: Locator;
  readonly dateRangePicker: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.periodPerformanceTab = page.locator('button:has-text("Period Performance")');
    this.periodTable = page.locator('table');
    this.periodTableRows = page.locator('table tbody tr');
    this.dateRangePicker = page.locator('input[type="date"], [class*="date-picker"], [class*="datepicker"]').first();
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=period-performance`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPeriodPerformanceTabActive(): Promise<void> {
    await this.verifyElementVisible(this.periodPerformanceTab);
  }
}
