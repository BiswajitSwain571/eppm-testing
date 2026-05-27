import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ResourceRolesPage extends BasePage {
  // ── Page header ──────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Actions ───────────────────────────────────────────────────────────────
  readonly addRoleButton: Locator;

  // ── Filter tabs ───────────────────────────────────────────────────────────
  readonly allFilterButton: Locator;
  readonly manpowerFilterButton: Locator;
  readonly equipmentFilterButton: Locator;
  readonly materialFilterButton: Locator;

  // ── Search ────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Table ─────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;

  // ── Add Role form (modal / panel) ─────────────────────────────────────────
  readonly roleCodeInput: Locator;
  readonly roleNameInput: Locator;
  readonly roleTypeSelect: Locator;
  readonly saveRoleButton: Locator;
  readonly cancelRoleButton: Locator;

  // ── Edit Role dialog ──────────────────────────────────────────────────────
  readonly editDialog: Locator;
  readonly editCodeInput: Locator;
  readonly editNameInput: Locator;
  readonly editDescriptionInput: Locator;
  readonly editSortOrderInput: Locator;
  readonly editActiveCheckbox: Locator;
  readonly addRateButton: Locator;
  readonly saveChangesButton: Locator;
  readonly editCancelButton: Locator;
  readonly closeEditDialogButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();

    this.addRoleButton = page.locator('button', { hasText: 'Add Role' });

    this.allFilterButton = page.locator('button', { hasText: 'All' });
    this.manpowerFilterButton = page.locator('button', { hasText: 'Manpower' });
    this.equipmentFilterButton = page.locator('button', { hasText: 'Equipment' });
    this.materialFilterButton = page.locator('button', { hasText: 'Material' });

    this.searchInput = page.locator('input[placeholder="Search by code or name…"]');

    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');

    this.breadcrumbHome = page.locator('nav[aria-label="Breadcrumbs"] a[href="/"]');

    // Add Role dialog
    const addDlg = page.getByRole('dialog', { name: 'New role' });
    this.roleCodeInput = addDlg.getByRole('textbox', { name: 'Code *' });
    this.roleNameInput = addDlg.getByRole('textbox', { name: 'Name *' });
    this.roleTypeSelect = addDlg.getByLabel('Resource Type *');
    this.saveRoleButton = addDlg.getByRole('button', { name: 'Create' });
    this.cancelRoleButton = addDlg.getByRole('button', { name: 'Cancel' });

    // Edit Role dialog
    const editDlg = page.getByRole('dialog', { name: 'Edit role' });
    this.editDialog = editDlg;
    this.editCodeInput = editDlg.getByRole('textbox', { name: 'Code *' });
    this.editNameInput = editDlg.getByRole('textbox', { name: 'Name *' });
    this.editDescriptionInput = editDlg.getByRole('textbox', { name: 'Description' });
    this.editSortOrderInput = editDlg.getByRole('textbox', { name: 'Sort Order' });
    this.editActiveCheckbox = editDlg.getByRole('checkbox', { name: 'Active' });
    this.addRateButton = editDlg.getByRole('button', { name: 'Add Rate' });
    this.saveChangesButton = editDlg.getByRole('button', { name: 'Save changes' });
    this.editCancelButton = editDlg.getByRole('button', { name: 'Cancel' });
    this.closeEditDialogButton = editDlg.getByRole('button', { name: 'Close' });
  }

  async navigateToResourceRoles(): Promise<void> {
    await this.goto('/admin/resource-roles');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Resource Roles');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Pure metadata — rates live on the individual Resource');
  }

  async verifyAddRoleButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.addRoleButton);
  }

  async verifyFilterButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.allFilterButton);
    await this.verifyElementVisible(this.manpowerFilterButton);
    await this.verifyElementVisible(this.equipmentFilterButton);
    await this.verifyElementVisible(this.materialFilterButton);
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Active'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyAddRoleButtonVisible();
    await this.verifyFilterButtonsVisible();
    await this.verifySearchInputVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async clickFilterButton(filter: 'All' | 'Manpower' | 'Equipment' | 'Material'): Promise<void> {
    const buttonMap = {
      All: this.allFilterButton,
      Manpower: this.manpowerFilterButton,
      Equipment: this.equipmentFilterButton,
      Material: this.materialFilterButton,
    };
    await this.click(buttonMap[filter]);
    await this.page.waitForTimeout(500);
  }

  async searchRole(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async getRowByCode(code: string): Promise<Locator> {
    return this.tableRows.filter({ hasText: code });
  }

  async verifyRoleInTable(code: string): Promise<void> {
    await this.verifyElementVisible(this.tableRows.filter({ hasText: code }));
  }

  async addRole(data: {
    code: string;
    name: string;
    type?: 'LABOR' | 'EQUIPMENT' | 'MATERIAL';
  }): Promise<void> {
    await this.click(this.addRoleButton);
    await this.page.waitForTimeout(500);
    await this.fill(this.roleCodeInput, data.code);
    await this.fill(this.roleNameInput, data.name);
    if (data.type) {
      const labelMap: Record<string, string> = {
        LABOR: 'Labor (LABOR)',
        MANPOWER: 'Manpower (MANPOWER)',
        EQUIPMENT: 'Equipment (EQUIPMENT)',
        MATERIAL: 'Material (MATERIAL)',
      };
      await this.roleTypeSelect.selectOption({ label: labelMap[data.type] });
    }
    await this.click(this.saveRoleButton);
    await this.page.waitForTimeout(1000);
  }

  async cancelAddRoleForm(): Promise<void> {
    await this.click(this.addRoleButton);
    await this.page.waitForTimeout(500);
    await this.click(this.cancelRoleButton);
    await this.page.waitForTimeout(500);
  }

  async clickConfigureRates(code: string): Promise<void> {
    await this.fill(this.searchInput, code);
    await this.page.waitForTimeout(300);
    const row = this.tableRows.filter({ hasText: code });
    await this.click(row.getByRole('link', { name: 'Configure rates' }));
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async clickEditButtonForRow(code: string): Promise<void> {
    await this.fill(this.searchInput, code);
    await this.page.waitForTimeout(300);
    const row = this.tableRows.filter({ hasText: code });
    await this.click(row.getByRole('button', { name: 'Edit' }));
  }

  async clickDeleteButtonForRow(code: string): Promise<void> {
    await this.fill(this.searchInput, code);
    await this.page.waitForTimeout(300);
    const row = this.tableRows.filter({ hasText: code });
    await this.click(row.getByRole('button', { name: 'Delete' }));
  }

  async editRole(
    code: string,
    data: { name?: string; description?: string; sortOrder?: number },
  ): Promise<void> {
    await this.clickEditButtonForRow(code);
    await this.page.waitForTimeout(500);
    if (data.name !== undefined) {
      await this.editNameInput.clear();
      await this.fill(this.editNameInput, data.name);
    }
    if (data.description !== undefined) {
      await this.editDescriptionInput.clear();
      await this.fill(this.editDescriptionInput, data.description);
    }
    if (data.sortOrder !== undefined) {
      await this.editSortOrderInput.clear();
      await this.fill(this.editSortOrderInput, String(data.sortOrder));
    }
    await this.click(this.saveChangesButton);
    await this.page.waitForTimeout(1000);
  }

  async addRateToRole(
    code: string,
    rateData: { category: string; grade?: string; unit?: string; rate?: number },
  ): Promise<void> {
    await this.clickEditButtonForRow(code);
    await this.page.waitForTimeout(500);
    await this.click(this.addRateButton);
    await this.page.waitForTimeout(300);
    const lastRow = this.editDialog.locator('table tbody tr').last();
    await lastRow.getByRole('combobox').nth(0).selectOption(rateData.category);
    if (rateData.grade) {
      await lastRow.getByRole('combobox').nth(1).selectOption(rateData.grade);
    }
    if (rateData.unit) {
      await lastRow.getByRole('combobox').nth(2).selectOption(rateData.unit);
    }
    if (rateData.rate !== undefined) {
      await lastRow.getByRole('spinbutton').fill(String(rateData.rate));
    }
    await this.click(this.saveChangesButton);
    await this.page.waitForTimeout(1000);
  }

  async deleteRole(code: string, accept = false): Promise<void> {
    this.page.once('dialog', async (dialog) => {
      if (accept) await dialog.accept();
      else await dialog.dismiss();
    });
    await this.clickDeleteButtonForRow(code);
    await this.page.waitForTimeout(500);
  }
}
