import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class UnitRateMasterPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly allFilterButton: Locator;
  readonly equipmentFilterButton: Locator;
  readonly manpowerFilterButton: Locator;
  readonly materialFilterButton: Locator;
  readonly subContractFilterButton: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.allFilterButton = page.locator('button', { hasText: 'All' });
    this.equipmentFilterButton = page.locator('button', { hasText: 'Equipment' });
    this.manpowerFilterButton = page.locator('button', { hasText: 'Manpower' });
    this.materialFilterButton = page.locator('button', { hasText: 'Material' });
    this.subContractFilterButton = page.locator('button', { hasText: 'Sub-Contract' });
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
  }

  async navigateToUnitRateMaster(): Promise<void> {
    await this.goto('/admin/unit-rate-master');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Unit Rate Master');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
  }

  async verifyCategoryFilterButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.allFilterButton);
    await this.verifyElementVisible(this.equipmentFilterButton);
    await this.verifyElementVisible(this.manpowerFilterButton);
    await this.verifyElementVisible(this.materialFilterButton);
    await this.verifyElementVisible(this.subContractFilterButton);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Category', 'Description', 'Unit', 'Budgeted Rate', 'Actual Rate', 'Variance', 'Remarks'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyCategoryFilterButtonsVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async clickCategoryFilter(button: Locator): Promise<void> {
    await this.click(button);
    await this.page.waitForTimeout(500);
  }
}
