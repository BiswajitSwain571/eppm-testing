import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class SubcontractorPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly tipBanner: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly addSubcontractorButton: Locator;
  readonly searchInput: Locator;

  // ── Table ──────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly rowCountLabel: Locator;

  // ── Dialog (shared between Add and Edit) ───────────────────────────────────
  readonly dialog: Locator;
  readonly dialogHeading: Locator;
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly locationInput: Locator;
  readonly contactNameInput: Locator;
  readonly contactNumberInput: Locator;
  readonly activeCheckbox: Locator;
  readonly remarksInput: Locator;
  readonly createButton: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;
  readonly closeButton: Locator;

  // ── Breadcrumb ─────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'Sub-Contractors' });
    this.pageSubtitle = page.locator('p', { hasText: 'Admin-managed directory' });
    this.tipBanner    = page.locator('*', { hasText: 'Tip · Sub-Contractors' }).first();

    this.addSubcontractorButton = page.getByRole('button', { name: 'Add Sub-Contractor' });
    this.searchInput            = page.getByPlaceholder('Search by code or name…');

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');
    this.rowCountLabel = page.locator('*', { hasText: /^\d+ rows?$/ }).last();

    this.dialog        = page.getByRole('dialog');
    this.dialogHeading = this.dialog.getByRole('heading').first();

    // Form fields are unlabelled textboxes — address by position within the dialog
    this.codeInput          = this.dialog.getByRole('textbox').nth(0);
    this.nameInput          = this.dialog.getByRole('textbox').nth(1);
    this.locationInput      = this.dialog.getByRole('textbox').nth(2);
    this.contactNameInput   = this.dialog.getByRole('textbox').nth(3);
    this.contactNumberInput = this.dialog.getByRole('textbox').nth(4);
    this.activeCheckbox     = this.dialog.getByRole('checkbox', { name: 'Active' });
    this.remarksInput       = this.dialog.getByRole('textbox').nth(5);

    this.createButton = this.dialog.getByRole('button', { name: 'Create Sub-Contractor' });
    this.saveButton   = this.dialog.getByRole('button', { name: 'Save Changes' });
    this.cancelButton = this.dialog.getByRole('button', { name: 'Cancel' });
    this.closeButton  = this.dialog.getByRole('button', { name: 'Close' });

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToSubcontractor(): Promise<void> {
    await this.goto('/admin/sub-contractors');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Page verifications ─────────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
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
    await this.verifyPageSubtitle();
    await this.verifyElementVisible(this.addSubcontractorButton);
    await this.verifyElementVisible(this.searchInput);
    await this.verifyTableVisible();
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

  // ── Search ─────────────────────────────────────────────────────────────────
  async searchSubcontractor(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.waitForTimeout(500);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await this.page.waitForTimeout(500);
  }

  // ── Add dialog ─────────────────────────────────────────────────────────────
  async clickAddSubcontractor(): Promise<void> {
    await this.click(this.addSubcontractorButton);
    await this.dialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.dialogHeading);
    await this.verifyText(this.dialogHeading, 'New Sub-Contractor');
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.createButton);
    await this.verifyElementVisible(this.cancelButton);
  }

  async fillAddForm(data: {
    code: string;
    name: string;
    location?: string;
    contactName?: string;
    contactNumber?: string;
    remarks?: string;
    active?: boolean;
  }): Promise<void> {
    await this.fill(this.codeInput, data.code);
    await this.fill(this.nameInput, data.name);
    if (data.location)      await this.fill(this.locationInput, data.location);
    if (data.contactName)   await this.fill(this.contactNameInput, data.contactName);
    if (data.contactNumber) await this.fill(this.contactNumberInput, data.contactNumber);
    if (data.remarks)       await this.fill(this.remarksInput, data.remarks);
    if (data.active === false && await this.activeCheckbox.isChecked()) {
      await this.activeCheckbox.uncheck();
    }
  }

  async submitAddForm(): Promise<void> {
    await this.click(this.createButton);
    await this.page.waitForTimeout(800);
  }

  async addSubcontractor(data: {
    code: string;
    name: string;
    location?: string;
    contactName?: string;
    contactNumber?: string;
    remarks?: string;
  }): Promise<void> {
    await this.clickAddSubcontractor();
    await this.fillAddForm(data);
    await this.submitAddForm();
    await this.verifyRowExists(data.code);
  }

  // ── Edit dialog ────────────────────────────────────────────────────────────
  async clickEditByCode(code: string): Promise<void> {
    await this.getRowByCode(code).getByRole('button', { name: 'Edit' }).click();
    await this.dialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.dialogHeading);
    await this.verifyText(this.dialogHeading, 'Edit Sub-Contractor');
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
    // Register dialog handler BEFORE click — Delete triggers a native window.confirm()
    this.page.once('dialog', dialog => dialog.accept());
    // dispatchEvent bypasses the Ask AI FAB that physically overlaps bottom rows
    await this.getRowByCode(code).getByRole('button', { name: 'Delete' }).dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }

  // ── Cancel / Close dialog ──────────────────────────────────────────────────
  async cancelDialog(): Promise<void> {
    await this.click(this.cancelButton);
    await this.dialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async closeDialog(): Promise<void> {
    await this.click(this.closeButton);
    await this.dialog.waitFor({ state: 'hidden', timeout: 10000 });
  }
}