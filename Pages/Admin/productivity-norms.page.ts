import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProductivityNormsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly addNormButton: Locator;
  readonly manpowerFilterButton: Locator;
  readonly equipmentFilterButton: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.addNormButton = page.locator('button', { hasText: 'Add Norm' });
    this.manpowerFilterButton = page.locator('button', { hasText: 'Manpower' });
    this.equipmentFilterButton = page.locator('button', { hasText: 'Equipment' });
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
  }

  async navigateToProductivityNorms(): Promise<void> {
    await this.goto('/admin/productivity-norms');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.addNormButton.waitFor({ state: 'visible', timeout: 15000 });
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Productivity Norms');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Activity-wise man-day and equipment-hour output rates');
  }

  async verifyAddNormButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.addNormButton);
  }

  async verifyCategoryFilterButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.manpowerFilterButton);
    await this.verifyElementVisible(this.equipmentFilterButton);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Activity', 'Unit', 'Output / Man / Day', 'Crew Size', 'Gang Output / Day', 'Remarks', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyAddNormButtonVisible();
    await this.verifyCategoryFilterButtonsVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async clickManpowerFilter(): Promise<void> {
    await this.click(this.manpowerFilterButton);
    await this.page.waitForTimeout(500);
  }

  async clickEquipmentFilter(): Promise<void> {
    await this.click(this.equipmentFilterButton);
    await this.page.waitForTimeout(500);
  }
}
