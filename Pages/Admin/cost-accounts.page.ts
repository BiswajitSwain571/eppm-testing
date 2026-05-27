import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class CostAccountsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly newCostAccountButton: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.newCostAccountButton = page.locator('button', { hasText: 'New Cost Account' });
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
  }

  async navigateToCostAccounts(): Promise<void> {
    await this.goto('/admin/cost-accounts');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Cost Accounts');
  }

  async verifyNewCostAccountButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newCostAccountButton);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Description', 'Parent', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyNewCostAccountButtonVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }
}
