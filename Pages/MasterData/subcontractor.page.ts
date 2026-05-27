import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class SubcontractorPage extends BasePage {
  // ── Page header
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Toolbar
  readonly addSubcontractorButton: Locator;
  readonly searchInput: Locator;

  // ── Table
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Add / Edit dialog
  readonly dialog: Locator;
  readonly dialogHeading: Locator;
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly contactPersonInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly addressInput: Locator;
  readonly statusToggle: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  // ── Row-level action buttons
  readonly editButtons: Locator;
  readonly deleteButtons: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.getByRole('heading', { level: 1 });
    this.pageSubtitle = page.locator('p').first();

    this.addSubcontractorButton = page.getByRole('button', { name: /add subcontractor/i });
    this.searchInput            = page.locator('input[placeholder*="Search" i], input[type="search"]').first();

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');

    this.dialog        = page.getByRole('dialog');
    this.dialogHeading = this.dialog.getByRole('heading').first();
    this.codeInput     = this.dialog.getByRole('textbox', { name: /code/i });
    this.nameInput     = this.dialog.getByRole('textbox', { name: /name/i });
    this.contactPersonInput = this.dialog.getByRole('textbox', { name: /contact person/i });
    this.emailInput    = this.dialog.getByRole('textbox', { name: /email/i });
    this.phoneInput    = this.dialog.getByRole('textbox', { name: /phone|mobile/i });
    this.addressInput  = this.dialog.getByRole('textbox', { name: /address/i });
    this.statusToggle  = this.dialog.getByRole('checkbox', { name: /active/i });
    this.saveButton    = this.dialog.getByRole('button', { name: /save/i });
    this.cancelButton  = this.dialog.getByRole('button', { name: /cancel/i });

    this.editButtons   = page.getByRole('button', { name: /edit/i });
    this.deleteButtons = page.getByRole('button', { name: /delete/i });
  }

  async navigateToSubcontractor(): Promise<void> {
    await this.goto('/admin/subcontractors');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async searchSubcontractor(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.waitForTimeout(500);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await this.page.waitForTimeout(500);
  }

  async clickAddSubcontractor(): Promise<void> {
    await this.click(this.addSubcontractorButton);
    await this.dialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async cancelDialog(): Promise<void> {
    await this.click(this.cancelButton);
    await this.dialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Subcontractor');
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAddDialogElements(): Promise<void> {
    await this.verifyElementVisible(this.dialogHeading);
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.saveButton);
    await this.verifyElementVisible(this.cancelButton);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyElementVisible(this.addSubcontractorButton);
    await this.verifyTableVisible();
  }
}
