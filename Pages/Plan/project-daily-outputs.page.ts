import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectDailyOutputsPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly dailyOutputsTab: Locator;
  readonly dailyOutputsTable: Locator;
  readonly dailyOutputsTableRows: Locator;
  readonly addOutputButton: Locator;
  readonly dateFilter: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.dailyOutputsTab = page.locator('button:has-text("Daily Outputs")');
    this.dailyOutputsTable = page.locator('table');
    this.dailyOutputsTableRows = page.locator('table tbody tr');
    this.addOutputButton = page.locator('button:has-text("Add Output"), button:has-text("New Output"), button:has-text("+ Output")');
    this.dateFilter = page.locator('input[type="date"]').first();
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/daily-outputs`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyDailyOutputsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.dailyOutputsTab);
  }

  async getDailyOutputRowCount(): Promise<number> {
    return await this.dailyOutputsTableRows.count();
  }
}
