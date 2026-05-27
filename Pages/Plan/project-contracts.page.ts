import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectContractsPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly contractsTab: Locator;
  readonly contractsHeading: Locator;
  readonly newContractButton: Locator;
  readonly contractsTable: Locator;
  readonly contractsTableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.contractsTab = page.locator('button:has-text("Contracts")');
    this.contractsHeading = page.locator('h2:has-text("Contracts"), h3:has-text("Contracts")');
    this.newContractButton = page.locator('button:has-text("New Contract"), button:has-text("+ Contract")');
    this.contractsTable = page.locator('table');
    this.contractsTableRows = page.locator('table tbody tr');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/contracts`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyContractsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.contractsTab);
  }

  async verifyContractsHeading(): Promise<void> {
    await this.verifyElementVisible(this.contractsHeading);
  }

  async getContractRowCount(): Promise<number> {
    return await this.contractsTableRows.count();
  }
}
