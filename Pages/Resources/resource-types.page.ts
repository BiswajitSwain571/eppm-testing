import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ResourceTypesPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly tipBanner: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly newResourceTypeButton: Locator;

  // ── Table ──────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly rowCountLabel: Locator;

  // ── Inline form (shared between Add and Edit) ──────────────────────────────
  readonly addFormHeading: Locator;
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly sortOrderInput: Locator;
  readonly activeCheckbox: Locator;
  readonly createButton: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'Resource Types' });
    this.pageSubtitle = page.locator('p', { hasText: 'Manage the list of Resource Type' });
    this.tipBanner    = page.locator('*', { hasText: 'Tip · Resource Types' }).first();

    this.newResourceTypeButton = page.getByRole('button', { name: '+ New Resource Type' });

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');
    this.rowCountLabel = page.locator('*', { hasText: /^\d+ rows?$/ }).last();

    this.addFormHeading  = page.getByRole('heading', { level: 2, name: 'New Resource Type' });
    this.codeInput        = page.getByRole('textbox', { name: 'e.g. SUBCONTRACTOR' });
    this.nameInput        = page.getByRole('textbox', { name: 'e.g. Sub-Contractor' });
    this.descriptionInput = page.getByRole('textbox', { name: 'Optional notes describing how this type is used' });
    this.sortOrderInput   = page.getByRole('spinbutton');
    this.activeCheckbox   = page.getByRole('checkbox', { name: 'Active (shown in new-resource dropdowns)' });
    this.createButton     = page.getByRole('button', { name: 'Create' });
    this.saveButton       = page.getByRole('button', { name: 'Save Changes' });
    this.cancelButton     = page.getByRole('button', { name: 'Cancel' });

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToResourceTypes(): Promise<void> {
    await this.goto('/admin/resource-types');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Page verifications ─────────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true })
      );
    }
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyElementVisible(this.newResourceTypeButton);
    await this.verifyElementVisible(this.table);
    await this.verifyBreadcrumbVisible();
  }

  // ── Table helpers ──────────────────────────────────────────────────────────
  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  getRowByCode(code: string): Locator {
    return this.tableRows.filter({ hasText: code });
  }

  async verifyRowExists(code: string): Promise<void> {
    await this.verifyElementVisible(this.getRowByCode(code));
  }

  async verifyRowNotExists(code: string): Promise<void> {
    await expect(this.getRowByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  async verifyRowIsLocked(code: string): Promise<void> {
    const row = this.getRowByCode(code);
    await this.verifyElementVisible(row.getByText('Locked'));
    await expect(row.getByRole('button', { name: 'Edit' })).not.toBeVisible();
    await expect(row.getByRole('button', { name: 'Delete' })).not.toBeVisible();
  }

  // ── Add form ───────────────────────────────────────────────────────────────
  async clickNewResourceType(): Promise<void> {
    await this.click(this.newResourceTypeButton);
    await this.addFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.addFormHeading);
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.createButton);
    await this.verifyElementVisible(this.cancelButton);
  }

  async fillAddForm(data: {
    code: string;
    name: string;
    description?: string;
    sortOrder?: number;
    active?: boolean;
  }): Promise<void> {
    await this.fill(this.codeInput, data.code);
    await this.fill(this.nameInput, data.name);
    if (data.description)       await this.fill(this.descriptionInput, data.description);
    if (data.sortOrder !== undefined) {
      await this.sortOrderInput.clear();
      await this.fill(this.sortOrderInput, String(data.sortOrder));
    }
    if (data.active === false && await this.activeCheckbox.isChecked()) {
      await this.activeCheckbox.uncheck();
    }
  }

  async submitAddForm(): Promise<void> {
    await this.click(this.createButton);
    await this.page.waitForTimeout(800);
  }

  async cancelForm(): Promise<void> {
    await this.click(this.cancelButton);
    await this.page.waitForTimeout(500);
  }

  // ── Edit form ──────────────────────────────────────────────────────────────
  async clickEditByCode(code: string): Promise<void> {
    await this.getRowByCode(code).getByRole('button', { name: 'Edit' }).click();
    await this.saveButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditFormVisible(): Promise<void> {
    const editHeading = this.page.getByRole('heading', { level: 2 }).filter({ hasText: /^Edit "/ });
    await this.verifyElementVisible(editHeading);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.saveButton);
    await this.verifyElementVisible(this.cancelButton);
  }

  async submitEditForm(): Promise<void> {
    await this.click(this.saveButton);
    await this.page.waitForTimeout(800);
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  async clickDeleteByCode(code: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.getRowByCode(code).getByRole('button', { name: 'Delete' }).dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }
}