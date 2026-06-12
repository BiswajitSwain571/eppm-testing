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
  readonly searchInput: Locator;

  // ── Add / Edit dialog ──────────────────────────────────────────────────────
  readonly normDialog: Locator;
  readonly addFormHeading: Locator;
  readonly editFormHeading: Locator;

  // Scope radios
  readonly scopeVariantRadio: Locator;
  readonly scopeRoleOnlyRadio: Locator;
  readonly scopeUnscopedRadio: Locator;

  // Shared form elements
  // Work Activity is always nth(0) combobox; Unit is last() when Unscoped (no role dropdown)
  readonly workActivitySelect: Locator;
  readonly unitSelect: Locator;

  // Manpower-specific form fields
  readonly outputPerManDayInput: Locator;
  readonly crewSizeInput: Locator;

  // Equipment-specific form fields
  readonly equipmentSpecInput: Locator;
  readonly outputPerDayInput: Locator;
  readonly outputPerHourInput: Locator;
  readonly workingHrsDayInput: Locator;
  readonly fuelLitresInput: Locator;

  // Dialog actions
  readonly saveNormButton: Locator;
  readonly updateNormButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole('heading', { level: 1, name: 'Productivity Norms' });
    this.tipBanner   = page.locator('*', { hasText: 'Tip · Productivity Norms' }).first();

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.addNormButton         = page.getByRole('button', { name: 'Add Norm' });
    this.manpowerFilterButton  = page.getByRole('button', { name: 'Manpower' });
    this.equipmentFilterButton = page.getByRole('button', { name: 'Equipment' });

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');
    this.searchInput  = page.getByRole('textbox', { name: 'Search...' });

    this.normDialog      = page.getByRole('dialog');
    this.addFormHeading  = page.getByRole('heading', { level: 2, name: 'New Productivity Norm' });
    this.editFormHeading = page.getByRole('heading', { level: 2, name: 'Edit Productivity Norm' });

    this.scopeVariantRadio   = page.getByRole('radio', { name: /Variant/ });
    this.scopeRoleOnlyRadio  = page.getByRole('radio', { name: /Role only/ });
    this.scopeUnscopedRadio  = page.getByRole('radio', { name: 'Unscoped (any role on this activity)' });

    // Work Activity is always the first combobox; Unit is always the last when Unscoped
    this.workActivitySelect = this.normDialog.getByRole('combobox').nth(0);
    this.unitSelect         = this.normDialog.getByRole('combobox').last();

    // Manpower: nth(0)=Output/ManDay, nth(1)=Crew Size
    this.outputPerManDayInput = this.normDialog.getByRole('spinbutton').nth(0);
    this.crewSizeInput        = this.normDialog.getByRole('spinbutton').nth(1);

    // Equipment: nth(0)=Output/Day, nth(1)=Output/Hr, nth(2)=Working Hrs, nth(3)=Fuel L/Hr
    this.equipmentSpecInput = this.normDialog.getByPlaceholder(/JCB 210/);
    this.outputPerDayInput  = this.normDialog.getByRole('spinbutton').nth(0);
    this.outputPerHourInput = this.normDialog.getByRole('spinbutton').nth(1);
    this.workingHrsDayInput = this.normDialog.getByRole('spinbutton').nth(2);
    this.fuelLitresInput    = this.normDialog.getByRole('spinbutton').nth(3);

    this.saveNormButton   = page.getByRole('button', { name: 'Save Norm' });
    this.updateNormButton = page.getByRole('button', { name: 'Update Norm' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToProductivityNorms(): Promise<void> {
    await this.goto('/admin/productivity-norms');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.addNormButton.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Tab switching ──────────────────────────────────────────────────────────
  async clickManpowerTab(): Promise<void> {
    await this.click(this.manpowerFilterButton);
    await this.table.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickEquipmentTab(): Promise<void> {
    await this.click(this.equipmentFilterButton);
    await this.table.waitFor({ state: 'visible', timeout: 10000 });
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

  async verifySearchVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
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
    normType?: 'manpower' | 'equipment';
    unit?: string;
    // Manpower
    outputPerManDay?: number;
    crewSize?: number;
    // Equipment
    equipmentSpec?: string;
    outputPerDay?: number;
    outputPerHour?: number;
    workingHrsPerDay?: number;
    fuelLitresPerHour?: number;
  }): Promise<void> {
    await this.workActivitySelect.selectOption({ label: data.workActivityName });
    // Unscoped: removes Role/Category/Grade dropdowns so unitSelect (.last()) stays the Unit select
    await this.scopeUnscopedRadio.check();
    if (data.unit) await this.unitSelect.selectOption(data.unit);

    if (!data.normType || data.normType === 'manpower') {
      if (data.outputPerManDay !== undefined) {
        await this.outputPerManDayInput.clear();
        await this.fill(this.outputPerManDayInput, String(data.outputPerManDay));
      }
      if (data.crewSize !== undefined) {
        await this.crewSizeInput.clear();
        await this.fill(this.crewSizeInput, String(data.crewSize));
      }
    } else {
      if (data.equipmentSpec) await this.fill(this.equipmentSpecInput, data.equipmentSpec);
      if (data.outputPerDay !== undefined) {
        await this.outputPerDayInput.clear();
        await this.fill(this.outputPerDayInput, String(data.outputPerDay));
      }
      if (data.outputPerHour !== undefined) {
        await this.outputPerHourInput.clear();
        await this.fill(this.outputPerHourInput, String(data.outputPerHour));
      }
      if (data.workingHrsPerDay !== undefined) {
        await this.workingHrsDayInput.clear();
        await this.fill(this.workingHrsDayInput, String(data.workingHrsPerDay));
      }
      if (data.fuelLitresPerHour !== undefined) {
        await this.fuelLitresInput.clear();
        await this.fill(this.fuelLitresInput, String(data.fuelLitresPerHour));
      }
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
