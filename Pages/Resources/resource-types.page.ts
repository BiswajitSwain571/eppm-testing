import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ResourceTypesPage extends BasePage {
  // ── Page header ──────────────────────────────────────────────────────────
  readonly pageHeading: Locator;

  // ── Actions ───────────────────────────────────────────────────────────────
  readonly newResourceTypeButton: Locator;

  // ── Table ─────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Badges ────────────────────────────────────────────────────────────────
  readonly systemBadge: Locator;
  readonly lockedBadge: Locator;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;

  // ── New Resource Type form (at /admin/resource-types/new) ─────────────────
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly sortOrderInput: Locator;
  readonly createButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1');

    this.newResourceTypeButton = page.locator('button', { hasText: 'New Resource Type' });

    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');

    this.systemBadge = page.locator('td, span').filter({ hasText: /^system$/ }).first();
    this.lockedBadge = page.locator('td, span').filter({ hasText: /^Locked$/ }).first();

    this.breadcrumbHome = page.locator('nav[aria-label="Breadcrumbs"] a[href="/"]');

    this.codeInput = page.getByPlaceholder('e.g. SUBCONTRACTOR');
    this.nameInput = page.getByPlaceholder('e.g. Sub-Contractor');
    this.descriptionInput = page.getByPlaceholder('Optional notes describing how this type is used');
    this.sortOrderInput = page.getByRole('spinbutton');
    this.createButton = page.getByRole('button', { name: 'Create' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });
  }

  async navigateToResourceTypes(): Promise<void> {
    await this.goto('/admin/resource-types');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async navigateToNewResourceTypeForm(): Promise<void> {
    await this.goto('/admin/resource-types/new');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Resource Types');
  }

  async verifyPageSubtitle(): Promise<void> {
    const subtitle = this.page.locator('p').filter({ hasText: 'Resource Type' }).first();
    await this.verifyElementVisible(subtitle);
  }

  async verifyNewResourceTypeButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newResourceTypeButton);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Description', 'Sort Order', 'System', 'Status', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewResourceTypeButtonVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async getRowByCode(code: string): Promise<Locator> {
    return this.tableRows.filter({ hasText: code });
  }

  async getRowEditButton(rowIndex: number): Promise<Locator> {
    return this.tableRows.nth(rowIndex).locator('button', { hasText: 'Edit' });
  }

  async verifyResourceTypeInTable(code: string): Promise<void> {
    await this.verifyElementVisible(this.tableRows.filter({ hasText: code }));
  }

  async createResourceType(data: {
    code: string;
    name: string;
    description?: string;
    sortOrder?: number;
  }): Promise<void> {
    await this.click(this.newResourceTypeButton);
    await this.page.waitForTimeout(500);
    await this.fill(this.codeInput, data.code);
    await this.fill(this.nameInput, data.name);
    if (data.description) {
      await this.fill(this.descriptionInput, data.description);
    }
    if (data.sortOrder !== undefined) {
      await this.sortOrderInput.clear();
      await this.fill(this.sortOrderInput, String(data.sortOrder));
    }
    await this.click(this.createButton);
    await this.page.waitForTimeout(1000);
  }

  async cancelNewResourceTypeForm(): Promise<void> {
    await this.click(this.newResourceTypeButton);
    await this.page.waitForTimeout(500);
    await this.click(this.cancelButton);
    await this.page.waitForTimeout(500);
  }
}
