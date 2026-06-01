import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class SkillsPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly tipBanner: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly addSkillButton: Locator;

  // ── Search ─────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Table ──────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Add / Edit form (inline panel) ─────────────────────────────────────────
  readonly addFormHeading: Locator;
  readonly editFormHeading: Locator;
  // Inputs have no placeholder text; search box is textbox nth(0), form inputs follow
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly sortOrderInput: Locator;
  readonly activeCheckbox: Locator;
  readonly createButton: Locator;
  readonly saveChangesButton: Locator;
  // Two Cancel buttons when form open (toolbar + form); .last() targets the form's Cancel
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole('heading', { level: 1, name: 'Skills' });
    this.tipBanner   = page.locator('*', { hasText: 'Tip · Skills' }).first();

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.addSkillButton = page.getByRole('button', { name: 'Add Skill' });

    this.searchInput = page.getByPlaceholder('Search by code or name…');

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');

    this.addFormHeading  = page.getByRole('heading', { level: 2, name: 'New Skill' });
    this.editFormHeading = page.getByRole('heading', { level: 2, name: 'Edit Skill' });

    // Search textbox is nth(0); Code/Name/Description are nth(1/2/3) when form is open
    this.codeInput        = page.getByRole('textbox').nth(1);
    this.nameInput        = page.getByRole('textbox').nth(2);
    this.descriptionInput = page.getByRole('textbox').nth(3);
    this.sortOrderInput   = page.getByRole('spinbutton');
    this.activeCheckbox   = page.getByRole('checkbox', { name: 'Active' });

    this.createButton      = page.getByRole('button', { name: 'Create' });
    this.saveChangesButton = page.getByRole('button', { name: 'Save Changes' });
    this.cancelButton      = page.getByRole('button', { name: 'Cancel' }).last();
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToSkills(): Promise<void> {
    await this.goto('/admin/skills');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.table.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Page verifications ─────────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyElementVisible(this.tipBanner);
    await this.verifyElementVisible(this.addSkillButton);
    await this.verifyElementVisible(this.searchInput);
    await this.verifyElementVisible(this.table);
    await this.verifyBreadcrumbVisible();
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  // ── Table helpers ──────────────────────────────────────────────────────────
  getRowByCode(code: string): Locator {
    return this.tableRows.filter({ hasText: code });
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async verifyRowExists(code: string): Promise<void> {
    // Search to bring the row into view (table container clips rows below 600px)
    await this.fill(this.searchInput, code);
    await expect(this.getRowByCode(code)).toBeVisible({ timeout: 10000 });
  }

  async verifyRowNotExists(code: string): Promise<void> {
    await this.fill(this.searchInput, code);
    await expect(this.getRowByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  // ── Add form ───────────────────────────────────────────────────────────────
  async clickAddSkill(): Promise<void> {
    await this.click(this.addSkillButton);
    await this.addFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.addFormHeading);
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.createButton);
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
    if (data.description) await this.fill(this.descriptionInput, data.description);
    if (data.sortOrder !== undefined) {
      await this.sortOrderInput.clear();
      await this.fill(this.sortOrderInput, String(data.sortOrder));
    }
    if (data.active === false && (await this.activeCheckbox.isChecked())) {
      await this.activeCheckbox.uncheck();
    }
  }

  async submitAddForm(): Promise<void> {
    await this.createButton.dispatchEvent('click');
    await expect(this.addFormHeading).not.toBeVisible({ timeout: 10000 });
  }

  async cancelForm(): Promise<void> {
    await this.cancelButton.dispatchEvent('click');
    await expect(this.addFormHeading).not.toBeVisible({ timeout: 5000 });
  }

  // ── Edit form ──────────────────────────────────────────────────────────────
  async clickEditByCode(code: string): Promise<void> {
    await this.fill(this.searchInput, code);
    await this.getRowByCode(code).getByRole('button', { name: 'Edit' }).dispatchEvent('click');
    await this.editFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.editFormHeading);
    await this.verifyElementVisible(this.saveChangesButton);
  }

  async submitEditForm(): Promise<void> {
    await this.saveChangesButton.dispatchEvent('click');
    await expect(this.editFormHeading).not.toBeVisible({ timeout: 10000 });
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  // Delete uses native window.confirm() — register handler before clicking
  async deleteByCode(code: string): Promise<void> {
    await this.fill(this.searchInput, code);
    this.page.once('dialog', dialog => dialog.accept());
    await this.getRowByCode(code).getByRole('button', { name: 'Delete' }).dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }
}