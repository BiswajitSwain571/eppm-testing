import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ResourceRolesPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly tipBanner: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly addRoleButton: Locator;

  // ── Filter tabs ────────────────────────────────────────────────────────────
  readonly filterAll: Locator;
  readonly filterManpower: Locator;
  readonly filterEquipment: Locator;
  readonly filterMaterial: Locator;

  // ── Search ─────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Table ──────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly rowCountLabel: Locator;

  // ── Add dialog (aria-label: "New role") ───────────────────────────────────
  readonly addDialog: Locator;
  readonly addCodeInput: Locator;
  readonly addNameInput: Locator;
  readonly addDescriptionInput: Locator;
  readonly addResourceTypeSelect: Locator;
  readonly addSortOrderInput: Locator;
  readonly addActiveCheckbox: Locator;
  readonly createButton: Locator;
  readonly addCancelButton: Locator;

  // ── Edit dialog (aria-label: "Edit role", opens as side panel) ────────────
  readonly editDialog: Locator;
  readonly editNameInput: Locator;
  readonly editDescriptionInput: Locator;
  readonly editSortOrderInput: Locator;
  readonly editActiveCheckbox: Locator;
  readonly saveChangesButton: Locator;
  readonly editCancelButton: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Configure Rates / Variants detail page ────────────────────────────────
  readonly backToRolesLink: Locator;

  // Manpower — "Add Rate" form
  readonly addRateButton: Locator;
  readonly rateCategorySelect: Locator;
  readonly rateGradeSelect: Locator;

  // Equipment / Material — "Add Variant" form (shared where labels match)
  readonly addVariantButton: Locator;
  readonly variantMakeInput: Locator;        // Equipment only
  readonly variantModelInput: Locator;       // Equipment only
  readonly variantStdOutputInput: Locator;   // Equipment only, optional
  readonly variantSpecGradeInput: Locator;   // Material only

  // Shared by all three variant/rate forms
  readonly rateUnitSelect: Locator;
  readonly rateValueInput: Locator;
  readonly rateCreateButton: Locator;
  readonly rateCancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'Resource Roles' });
    this.pageSubtitle = page.locator('p', { hasText: 'Pure metadata — rates live on the individual Resource' });
    this.tipBanner    = page.locator('*', { hasText: 'Tip · Resource Roles' }).first();

    this.addRoleButton = page.getByRole('button', { name: 'Add Role' });

    this.filterAll       = page.getByRole('button', { name: 'All' });
    this.filterManpower  = page.getByRole('button', { name: 'Manpower' });
    this.filterEquipment = page.getByRole('button', { name: 'Equipment' });
    this.filterMaterial  = page.getByRole('button', { name: 'Material' });

    this.searchInput = page.getByRole('textbox', { name: 'Search by code or name…' });

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');
    this.rowCountLabel = page.locator('*', { hasText: /^\d+ rows?$/ }).last();

    const addDlg = page.getByRole('dialog', { name: 'New role' });
    this.addDialog            = addDlg;
    this.addCodeInput         = addDlg.getByRole('textbox', { name: 'Code *' });
    this.addNameInput         = addDlg.getByRole('textbox', { name: 'Name *' });
    this.addDescriptionInput  = addDlg.getByRole('textbox', { name: 'Description' });
    this.addResourceTypeSelect = addDlg.getByRole('combobox', { name: 'Resource Type *' });
    this.addSortOrderInput    = addDlg.getByRole('textbox', { name: 'Sort Order' });
    this.addActiveCheckbox    = addDlg.getByRole('checkbox', { name: 'Active' });
    this.createButton         = addDlg.getByRole('button', { name: 'Create' });
    this.addCancelButton      = addDlg.getByRole('button', { name: 'Cancel' });

    const editDlg = page.getByRole('dialog', { name: 'Edit role' });
    this.editDialog           = editDlg;
    this.editNameInput        = editDlg.getByRole('textbox', { name: 'Name *' });
    this.editDescriptionInput = editDlg.getByRole('textbox', { name: 'Description' });
    this.editSortOrderInput   = editDlg.getByRole('textbox', { name: 'Sort Order' });
    this.editActiveCheckbox   = editDlg.getByRole('checkbox', { name: 'Active' });
    this.saveChangesButton    = editDlg.getByRole('button', { name: 'Save changes' });
    this.editCancelButton     = editDlg.getByRole('button', { name: 'Cancel' });

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.backToRolesLink       = page.getByRole('link', { name: 'Back to roles' });
    this.addRateButton         = page.getByRole('button', { name: 'Add Rate' });
    this.rateCategorySelect    = page.getByRole('combobox', { name: 'Category *' });
    this.rateGradeSelect       = page.getByRole('combobox', { name: 'Grade *' });
    this.addVariantButton      = page.getByRole('button', { name: 'Add Variant' });
    this.variantMakeInput      = page.getByRole('textbox', { name: 'Make *' });
    this.variantModelInput     = page.getByRole('textbox', { name: 'Model *' });
    this.variantStdOutputInput = page.getByRole('spinbutton', { name: /Standard Output/ });
    this.variantSpecGradeInput = page.getByRole('textbox', { name: 'Spec / Grade *' });
    this.rateUnitSelect        = page.getByRole('combobox', { name: 'Unit *' });
    this.rateValueInput        = page.getByRole('spinbutton', { name: 'Rate *' });
    this.rateCreateButton      = page.getByRole('button', { name: 'Create' });
    this.rateCancelButton      = page.getByRole('button', { name: 'Cancel' });
  }

  // ── Navigation ─────────────────────────────────────────────────────────────
  async navigateToResourceRoles(): Promise<void> {
    await this.goto('/admin/resource-roles');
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
    await this.verifyElementVisible(this.addRoleButton);
    await this.verifyElementVisible(this.filterAll);
    await this.verifyElementVisible(this.filterManpower);
    await this.verifyElementVisible(this.filterEquipment);
    await this.verifyElementVisible(this.filterMaterial);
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
    await this.verifyElementVisible(this.getRowByCode(code));
  }

  async verifyRowNotExists(code: string): Promise<void> {
    await expect(this.getRowByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  // ── Filter & Search ────────────────────────────────────────────────────────
  async clickFilter(filter: 'All' | 'Manpower' | 'Equipment' | 'Material'): Promise<void> {
    const map = {
      All: this.filterAll,
      Manpower: this.filterManpower,
      Equipment: this.filterEquipment,
      Material: this.filterMaterial,
    };
    await this.click(map[filter]);
    await this.page.waitForTimeout(500);
  }

  async searchRole(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
    await this.page.waitForTimeout(500);
  }

  async clearSearch(): Promise<void> {
    await this.searchInput.clear();
    await this.page.waitForTimeout(500);
  }

  // ── Add dialog ─────────────────────────────────────────────────────────────
  async clickAddRole(): Promise<void> {
    await this.click(this.addRoleButton);
    await this.addDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.addCodeInput);
    await this.verifyElementVisible(this.addNameInput);
    await this.verifyElementVisible(this.createButton);
    await this.verifyElementVisible(this.addCancelButton);
  }

  async fillAddForm(data: {
    code: string;
    name: string;
    description?: string;
    resourceType?: 'MANPOWER' | 'EQUIPMENT' | 'MATERIAL';
    sortOrder?: number;
    active?: boolean;
  }): Promise<void> {
    await this.fill(this.addCodeInput, data.code);
    await this.fill(this.addNameInput, data.name);
    if (data.description) await this.fill(this.addDescriptionInput, data.description);
    if (data.resourceType) {
      const labelMap: Record<string, string> = {
        MANPOWER: 'Manpower (MANPOWER)',
        EQUIPMENT: 'Equipment (EQUIPMENT)',
        MATERIAL: 'Material (MATERIAL)',
      };
      await this.addResourceTypeSelect.selectOption({ label: labelMap[data.resourceType] });
    }
    if (data.sortOrder !== undefined) {
      await this.addSortOrderInput.clear();
      await this.fill(this.addSortOrderInput, String(data.sortOrder));
    }
    if (data.active === false && await this.addActiveCheckbox.isChecked()) {
      await this.addActiveCheckbox.uncheck();
    }
  }

  async submitAddForm(): Promise<void> {
    await this.click(this.createButton);
    await this.addDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async cancelAddDialog(): Promise<void> {
    await this.click(this.addCancelButton);
    await this.addDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  // ── Edit dialog ────────────────────────────────────────────────────────────
  async clickEditByCode(code: string): Promise<void> {
    await this.getRowByCode(code).getByRole('button', { name: 'Edit' }).click();
    await this.editDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.editNameInput);
    await this.verifyElementVisible(this.saveChangesButton);
    await this.verifyElementVisible(this.editCancelButton);
  }

  async submitEditForm(): Promise<void> {
    await this.click(this.saveChangesButton);
    await this.page.waitForTimeout(1000);
    // Close side panel if still open after save
    const isOpen = await this.editDialog.isVisible();
    if (isOpen) await this.editCancelButton.click();
  }

  async cancelEditDialog(): Promise<void> {
    await this.click(this.editCancelButton);
    await this.editDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  // ── Delete ─────────────────────────────────────────────────────────────────
  async clickDeleteByCode(code: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.getRowByCode(code).getByRole('button', { name: 'Delete' }).dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }

  // ── Configure Rates ────────────────────────────────────────────────────────
  async clickConfigureRatesByCode(code: string): Promise<void> {
    await this.getRowByCode(code).getByRole('link', { name: 'Configure rates' }).click();
    await this.page.waitForLoadState('load');
    await this.page.waitForTimeout(500);
  }

  async verifyRatesPageHeading(type: 'Manpower' | 'Equipment' | 'Material'): Promise<void> {
    const headingMap: Record<string, string> = {
      Manpower: 'Manpower Rates',
      Equipment: 'Equipment Variants',
      Material: 'Material Variants',
    };
    await this.verifyElementVisible(
      this.page.getByRole('heading', { name: headingMap[type], level: 3 })
    );
  }

  async clickAddRateButton(): Promise<void> {
    await this.click(this.addRateButton);
    await this.rateCategorySelect.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickAddVariantButton(): Promise<void> {
    await this.click(this.addVariantButton);
    await this.rateCreateButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async fillEquipmentVariantForm(data: {
    make: string;
    model: string;
    unit?: string;
    rate: string;
  }): Promise<void> {
    await this.fill(this.variantMakeInput, data.make);
    await this.fill(this.variantModelInput, data.model);
    if (data.unit) await this.rateUnitSelect.selectOption({ label: data.unit });
    await this.rateValueInput.fill(data.rate);
  }

  async fillMaterialVariantForm(data: {
    spec: string;
    unit?: string;
    rate: string;
  }): Promise<void> {
    await this.fill(this.variantSpecGradeInput, data.spec);
    if (data.unit) await this.rateUnitSelect.selectOption({ label: data.unit });
    await this.rateValueInput.fill(data.rate);
  }

  async verifyEquipmentVariantRowExists(make: string): Promise<void> {
    await this.verifyElementVisible(
      this.page.locator('table tbody tr').filter({ hasText: make })
    );
  }

  async verifyMaterialVariantRowExists(spec: string): Promise<void> {
    await this.verifyElementVisible(
      this.page.locator('table tbody tr').filter({ hasText: spec })
    );
  }

  async fillRateForm(data: {
    category?: string;
    grade?: string;
    unit?: string;
    rate: string;
  }): Promise<void> {
    if (data.category) {
      await this.rateCategorySelect.selectOption({ label: data.category });
    } else {
      await this.rateCategorySelect.selectOption({ index: 1 });
    }
    if (data.grade) {
      await this.rateGradeSelect.selectOption({ label: data.grade });
    } else {
      await this.rateGradeSelect.selectOption({ index: 1 });
    }
    if (data.unit) {
      await this.rateUnitSelect.selectOption({ label: data.unit });
    }
    await this.rateValueInput.fill(data.rate);
  }

  async getSelectedRateCategory(): Promise<string> {
    return await this.rateCategorySelect.evaluate(
      (el: HTMLSelectElement) => el.options[el.selectedIndex]?.text ?? ''
    );
  }

  async submitRateForm(): Promise<void> {
    await this.click(this.rateCreateButton);
    await this.page.waitForTimeout(1000);
  }

  getRateRowByCategory(category: string): Locator {
    return this.page.locator('table tbody tr').filter({ hasText: category });
  }

  async verifyRateRowExists(category: string): Promise<void> {
    await this.verifyElementVisible(this.getRateRowByCategory(category));
  }

  async deleteRateByCategory(category: string): Promise<void> {
    this.page.once('dialog', d => d.accept());
    await this.getRateRowByCategory(category)
      .getByRole('button', { name: 'Delete' })
      .dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }

  async clickBackToRoles(): Promise<void> {
    await this.click(this.backToRolesLink);
    await this.tableRows.first().waitFor({ state: 'visible', timeout: 15000 });
  }
}