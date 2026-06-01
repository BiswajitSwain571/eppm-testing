import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProductivityNormsPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly tipBanner: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly addNormButton: Locator;
  readonly manpowerFilterButton: Locator;
  readonly equipmentFilterButton: Locator;

  // ── Table ──────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Add / Edit dialog ──────────────────────────────────────────────────────
  readonly normDialog: Locator;
  readonly addFormHeading: Locator;
  readonly editFormHeading: Locator;
  // Comboboxes: Work Activity is nth(0), Unit is last() — count changes with scope
  readonly workActivitySelect: Locator;
  readonly unitSelect: Locator;
  readonly scopeUnscopedRadio: Locator;
  readonly outputPerManDayInput: Locator;
  readonly crewSizeInput: Locator;
  readonly saveNormButton: Locator;
  readonly updateNormButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole('heading', { level: 1, name: 'Productivity Norms' });
    this.tipBanner   = page.locator('*', { hasText: 'Tip · Productivity Norms' }).first();

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.addNormButton        = page.getByRole('button', { name: 'Add Norm' });
    this.manpowerFilterButton = page.getByRole('button', { name: 'Manpower' });
    this.equipmentFilterButton = page.getByRole('button', { name: 'Equipment' });

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');

    this.normDialog      = page.getByRole('dialog');
    this.addFormHeading  = page.getByRole('heading', { level: 2, name: 'New Productivity Norm' });
    this.editFormHeading = page.getByRole('heading', { level: 2, name: 'Edit Productivity Norm' });

    // Work Activity is always the first combobox; Unit is always the last.
    // When scope is "Unscoped", Role/Category/Grade dropdowns disappear so .last() stays Unit.
    this.workActivitySelect  = this.normDialog.getByRole('combobox').nth(0);
    this.unitSelect          = this.normDialog.getByRole('combobox').last();
    this.scopeUnscopedRadio  = page.getByRole('radio', { name: 'Unscoped (any role on this activity)' });
    this.outputPerManDayInput = this.normDialog.getByRole('spinbutton').nth(0);
    this.crewSizeInput       = this.normDialog.getByRole('spinbutton').nth(1);

    this.saveNormButton   = page.getByRole('button', { name: 'Save Norm' });
    this.updateNormButton = page.getByRole('button', { name: 'Update Norm' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToProductivityNorms(): Promise<void> {
    await this.goto('/admin/productivity-norms');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.addNormButton.waitFor({ state: 'visible', timeout: 15000 });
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
    await this.verifyElementVisible(this.addNormButton);
    await this.verifyElementVisible(this.manpowerFilterButton);
    await this.verifyElementVisible(this.equipmentFilterButton);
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
  getRowByActivity(activityName: string): Locator {
    return this.tableRows.filter({ hasText: activityName });
  }

  async verifyRowExists(activityName: string): Promise<void> {
    await expect(this.getRowByActivity(activityName)).toBeVisible({ timeout: 10000 });
  }

  async verifyRowNotExists(activityName: string): Promise<void> {
    await expect(this.getRowByActivity(activityName)).not.toBeVisible({ timeout: 10000 });
  }

  // ── Add form ───────────────────────────────────────────────────────────────
  async clickAddNorm(): Promise<void> {
    await this.click(this.addNormButton);
    await this.addFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.addFormHeading);
    await this.verifyElementVisible(this.workActivitySelect);
    await this.verifyElementVisible(this.saveNormButton);
  }

  async fillAddForm(data: {
    workActivityName: string;
    unit: string;
    outputPerManDay?: number;
    crewSize?: number;
  }): Promise<void> {
    await this.workActivitySelect.selectOption({ label: data.workActivityName });
    // Unscoped scope: removes Role/Category/Grade dropdowns so unitSelect (.last()) stays the Unit select
    await this.scopeUnscopedRadio.check();
    await this.unitSelect.selectOption(data.unit);
    if (data.outputPerManDay !== undefined) {
      await this.outputPerManDayInput.clear();
      await this.fill(this.outputPerManDayInput, String(data.outputPerManDay));
    }
    if (data.crewSize !== undefined) {
      await this.crewSizeInput.clear();
      await this.fill(this.crewSizeInput, String(data.crewSize));
    }
  }

  async submitAddForm(): Promise<void> {
    await this.saveNormButton.dispatchEvent('click');
    await expect(this.addFormHeading).not.toBeVisible({ timeout: 10000 });
  }

  async cancelForm(): Promise<void> {
    await this.normDialog.getByRole('button', { name: 'Cancel' }).dispatchEvent('click');
    await expect(this.addFormHeading).not.toBeVisible({ timeout: 5000 });
  }

  // ── Edit form ──────────────────────────────────────────────────────────────
  async clickEditByActivity(activityName: string): Promise<void> {
    await this.getRowByActivity(activityName).getByRole('button', { name: 'Edit' }).dispatchEvent('click');
    await this.editFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.editFormHeading);
    await this.verifyElementVisible(this.updateNormButton);
  }

  async submitEditForm(): Promise<void> {
    await this.updateNormButton.dispatchEvent('click');
    await expect(this.editFormHeading).not.toBeVisible({ timeout: 10000 });
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  // Delete uses native window.confirm() — register handler before clicking
  async deleteByActivity(activityName: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.getRowByActivity(activityName).getByRole('button', { name: 'Delete' }).dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }
}