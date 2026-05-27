import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class OrganisationsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly newOrganisationLink: Locator;
  readonly searchInput: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly perPageSelect: Locator;
  readonly firstPageButton: Locator;
  readonly lastPageButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.newOrganisationLink = page.locator('a[href="/admin/organisations/new"]');
    this.searchInput = page.locator('input[placeholder="Search organisations…"]');
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.perPageSelect = page.locator('select');
    this.firstPageButton = page.locator('button:has-text("First")');
    this.lastPageButton = page.locator('button:has-text("Last")');
  }

  async navigateToOrganisations(): Promise<void> {
    await this.goto('/admin/organisations');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Contractor & Organisation Master');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Main contractors, sub-contractors');
  }

  async verifyNewOrganisationLinkVisible(): Promise<void> {
    await this.verifyElementVisible(this.newOrganisationLink);
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Type', 'PAN', 'GSTIN', 'Contact', 'Mobile', 'City', 'Status'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyPaginationVisible(): Promise<void> {
    await this.verifyElementVisible(this.firstPageButton);
    await this.verifyElementVisible(this.lastPageButton);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewOrganisationLinkVisible();
    await this.verifySearchInputVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
    await this.verifyPaginationVisible();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async searchOrganisation(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }
}
