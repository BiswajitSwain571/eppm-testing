import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class WorkActivitiesPage extends BasePage {
  readonly pageHeading: Locator;
  readonly addActivityButton: Locator;
  readonly deleteAllButton: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.addActivityButton = page.locator('button', { hasText: 'Add Activity' });
    this.deleteAllButton = page.locator('button', { hasText: 'Delete All' });
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
  }

  async navigateToWorkActivities(): Promise<void> {
    await this.goto('/admin/work-activities');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Work Activities');
  }

  async verifyAddActivityButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.addActivityButton);
  }

  async verifyDeleteAllButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.deleteAllButton);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Default Unit', 'Discipline', 'Sort', 'Active', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyAddActivityButtonVisible();
    await this.verifyDeleteAllButtonVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }
}
