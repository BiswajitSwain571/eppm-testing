import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectCostAccountsPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly costAccountsTab: Locator;
  readonly addCostAccountButton: Locator;
  readonly costAccountsTable: Locator;
  readonly costAccountsTableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.costAccountsTab = page.locator('button:has-text("Cost Accounts")');
    this.addCostAccountButton = page.locator('button:has-text("Add Cost Account"), button:has-text("New Cost Account"), button:has-text("+ Cost Account")');
    this.costAccountsTable = page.locator('table');
    this.costAccountsTableRows = page.locator('table tbody tr');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=cost-accounts`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyCostAccountsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.costAccountsTab);
  }

  async getCostAccountRowCount(): Promise<number> {
    return await this.costAccountsTableRows.count();
  }
}
