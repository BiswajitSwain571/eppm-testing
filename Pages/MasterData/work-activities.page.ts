import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class WorkActivitiesPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly tipBanner: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly addActivityButton: Locator;
  readonly deleteAllButton: Locator;

  // ── Search ─────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Table ──────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Add / Edit form (inline panel) ─────────────────────────────────────────
  // Inputs have no accessible names — positional selectors scoped to form context
  readonly saveActivityButton: Locator;
  readonly updateActivityButton: Locator;
  readonly formCancelButton: Locator;
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly defaultUnitSelect: Locator;
  readonly disciplineInput: Locator;
  readonly sortOrderInput: Locator;
  readonly activeCheckbox: Locator;
  readonly descriptionInput: Locator;

  // ── Norm combination radios ────────────────────────────────────────────────
  readonly normSeriesRadio: Locator;
  readonly normParallelRadio: Locator;
  readonly normSubstituteRadio: Locator;

  // ── Delete confirmation modal ──────────────────────────────────────────────
  readonly deleteConfirmModal: Locator;
  readonly deleteConfirmButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole('heading', { level: 1, name: 'Work Activities' });
    this.tipBanner   = page.locator('*', { hasText: 'Tip · Work Activities' }).first();

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.addActivityButton = page.getByRole('button', { name: 'Add Activity' });
    this.deleteAllButton   = page.getByRole('button', { name: 'Delete All' });

    this.searchInput = page.getByRole('searchbox', { name: 'Search by code, name, unit, or discipline…' });

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');

    this.saveActivityButton   = page.getByRole('button', { name: 'Save Activity' });
    this.updateActivityButton = page.getByRole('button', { name: 'Update Activity' });
    // Cancel at the bottom of the open form (last Cancel on page when no modal is open)
    this.formCancelButton = page.getByRole('button', { name: 'Cancel' }).last();

    // Form inputs — no IDs/aria-labels, use positional nth():
    // nth(0)=Code, nth(1)=Name, nth(2)=Discipline(placeholder), nth(3)=Description
    this.codeInput         = page.getByRole('textbox').nth(0);
    this.nameInput         = page.getByRole('textbox').nth(1);
    this.defaultUnitSelect = page.getByRole('combobox');
    this.disciplineInput   = page.getByPlaceholder('earthwork / pavement / structures');
    this.sortOrderInput    = page.getByRole('spinbutton');
    this.activeCheckbox    = page.getByRole('checkbox', { name: 'Active' });
    this.descriptionInput  = page.getByRole('textbox').nth(3);

    this.normSeriesRadio     = page.getByRole('radio', { name: /Series/ });
    this.normParallelRadio   = page.getByRole('radio', { name: /Parallel/ });
    this.normSubstituteRadio = page.getByRole('radio', { name: /Substitute/ });

    this.deleteConfirmModal  = page.locator('div.max-w-sm').filter({
      has: page.getByRole('heading', { name: 'Delete Work Activity', level: 3 }),
    });
    this.deleteConfirmButton = this.deleteConfirmModal.getByRole('button', { name: 'Delete' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToWorkActivities(): Promise<void> {
    await this.goto('/admin/work-activities');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.table.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Page verifications ─────────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyElementVisible(this.tipBanner);
    await this.verifyElementVisible(this.addActivityButton);
    await this.verifyElementVisible(this.searchInput);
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
    await expect(this.getRowByCode(code)).toBeVisible({ timeout: 10000 });
  }

  async verifyRowNotExists(code: string): Promise<void> {
    await expect(this.getRowByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  // ── Search ─────────────────────────────────────────────────────────────────
  async searchActivity(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.waitForTimeout(500);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await this.page.waitForTimeout(500);
  }

  // ── Add form ───────────────────────────────────────────────────────────────
  async clickAddActivity(): Promise<void> {
    await this.click(this.addActivityButton);
    await this.saveActivityButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.saveActivityButton);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.formCancelButton);
  }

  async fillAddForm(data: {
    code?: string;
    name: string;
    discipline?: string;
    sortOrder?: number;
    active?: boolean;
    normCombination?: 'series' | 'parallel' | 'substitute';
  }): Promise<void> {
    // Fill name first — the form auto-generates Code from Name when Code is blank.
    // After name is typed we wait briefly for the debounce, then override Code.
    await this.fill(this.nameInput, data.name);
    if (data.code) {
      await this.page.waitForTimeout(400);
      await this.codeInput.clear();
      await this.fill(this.codeInput, data.code);
    }
    if (data.discipline) await this.fill(this.disciplineInput, data.discipline);
    if (data.sortOrder !== undefined) {
      await this.sortOrderInput.clear();
      await this.fill(this.sortOrderInput, String(data.sortOrder));
    }
    if (data.active === false && await this.activeCheckbox.isChecked()) {
      await this.activeCheckbox.uncheck();
    }
    if (data.normCombination === 'parallel') await this.normParallelRadio.check();
    else if (data.normCombination === 'substitute') await this.normSubstituteRadio.check();
    // 'series' is the default — no action needed
  }

  async getAutoGeneratedCode(name: string): Promise<string> {
    const row = this.tableRows.filter({ hasText: name });
    return (await row.locator('td').nth(0).textContent()) ?? '';
  }

  async submitAddForm(): Promise<void> {
    await this.click(this.saveActivityButton);
    await expect(this.saveActivityButton).not.toBeVisible({ timeout: 10000 });
  }

  async cancelAddForm(): Promise<void> {
    await this.click(this.formCancelButton);
    await expect(this.saveActivityButton).not.toBeVisible({ timeout: 5000 });
  }

  // ── Edit form ──────────────────────────────────────────────────────────────
  async clickEditByCode(code: string): Promise<void> {
    await this.getRowByCode(code).getByRole('button', { name: 'Edit' }).click();
    await this.updateActivityButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.updateActivityButton);
    await this.verifyElementVisible(this.nameInput);
  }

  async submitEditForm(): Promise<void> {
    await this.click(this.updateActivityButton);
    await expect(this.updateActivityButton).not.toBeVisible({ timeout: 10000 });
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  async clickDeleteByCode(code: string): Promise<void> {
    await this.getRowByCode(code).getByRole('button', { name: 'Delete' }).click();
    await this.deleteConfirmModal.waitFor({ state: 'visible', timeout: 5000 });
    await this.click(this.deleteConfirmButton);
    await this.page.waitForTimeout(800);
  }
}