import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class UsersPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Action bar ────────────────────────────────────────────────────────────
  readonly newUserButton: Locator;

  // ── Filters ───────────────────────────────────────────────────────────────
  readonly roleFilterDropdown: Locator;
  readonly searchInput: Locator;
  readonly departmentSelect: Locator;

  // ── Presence filter tabs ──────────────────────────────────────────────────
  readonly allPresenceButton: Locator;
  readonly onSiteButton: Locator;
  readonly onLeaveButton: Locator;
  readonly transferredButton: Locator;
  readonly releasedButton: Locator;

  // ── User count ────────────────────────────────────────────────────────────
  readonly userCountLabel: Locator;

  // ── Table ─────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly selectAllCheckbox: Locator;

  // ── Column header locators ────────────────────────────────────────────────
  readonly usernameHeader: Locator;
  readonly emailHeader: Locator;
  readonly empCodeHeader: Locator;
  readonly designationHeader: Locator;
  readonly rolesHeader: Locator;
  readonly enabledHeader: Locator;
  readonly presenceHeader: Locator;
  readonly actionsHeader: Locator;

  // ── Row-level collections ─────────────────────────────────────────────────
  readonly editButtons: Locator;
  readonly deactivateButtons: Locator;
  readonly enabledToggles: Locator;

  // ── Edit User dialog ──────────────────────────────────────────────────────
  readonly editDialog: Locator;

  // Identity section
  readonly editUsernameInput: Locator;
  readonly editEmpCodeInput: Locator;
  readonly editEmailInput: Locator;
  readonly editFirstNameInput: Locator;
  readonly editLastNameInput: Locator;
  readonly editDesignationInput: Locator;
  readonly editPrimaryRoleInput: Locator;
  readonly editMobileInput: Locator;
  readonly editDepartmentSelect: Locator;

  // Lifecycle section
  readonly editPresenceSelect: Locator;
  readonly editJoiningDateInput: Locator;
  readonly editContractEndDateInput: Locator;

  // Access section
  readonly editPermissionProfileSelect: Locator;

  // Dialog buttons
  readonly editCancelButton: Locator;
  readonly editSaveButton: Locator;

  // ── New User dialog ───────────────────────────────────────────────────────
  readonly newUserDialog: Locator;
  readonly newUsernameInput: Locator;
  readonly newEmailInput: Locator;
  readonly newFirstNameInput: Locator;
  readonly newLastNameInput: Locator;
  readonly newDesignationInput: Locator;
  readonly newPrimaryRoleInput: Locator;
  readonly newMobileInput: Locator;
  readonly newDepartmentSelect: Locator;
  readonly newPermissionProfileSelect: Locator;
  readonly newJoiningDateInput: Locator;
  readonly newContractEndDateInput: Locator;
  readonly newUserCancelButton: Locator;
  readonly newUserSubmitButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();

    this.newUserButton = page.locator('button', { hasText: /new user/i });

    this.roleFilterDropdown = page.locator('[placeholder*="Filter by role"], button').filter({ hasText: /filter by role/i }).first();
    this.searchInput = page.getByRole('textbox', { name: /username.*email.*name.*employee code/i });
    this.departmentSelect = page.getByRole('combobox').filter({ hasText: /all departments/i });

    this.allPresenceButton = page.getByRole('button', { name: /^all$/i });
    this.onSiteButton = page.getByRole('button', { name: /on site/i });
    this.onLeaveButton = page.getByRole('button', { name: /on leave/i });
    this.transferredButton = page.getByRole('button', { name: /transferred/i });
    this.releasedButton = page.getByRole('button', { name: /released/i });

    this.userCountLabel = page.locator('*').filter({ hasText: /\d+ of \d+ users/ }).last();

    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.selectAllCheckbox = page.getByRole('columnheader', { name: /select all visible/i }).getByRole('checkbox');

    this.usernameHeader = this.tableHeaders.filter({ hasText: /^Username$/ });
    this.emailHeader = this.tableHeaders.filter({ hasText: /^Email$/ });
    this.empCodeHeader = this.tableHeaders.filter({ hasText: /emp\.?\s*code/i });
    this.designationHeader = this.tableHeaders.filter({ hasText: /^Designation$/ });
    this.rolesHeader = this.tableHeaders.filter({ hasText: /^Roles$/ });
    this.enabledHeader = this.tableHeaders.filter({ hasText: /^Enabled$/ });
    this.presenceHeader = this.tableHeaders.filter({ hasText: /^Presence$/ });
    this.actionsHeader = this.tableHeaders.filter({ hasText: /^Actions$/ });

    this.editButtons = page.locator('table tbody tr').getByRole('button', { name: 'Edit' });
    this.deactivateButtons = page.locator('table tbody tr').getByRole('button', { name: /deactivate/i });
    this.enabledToggles = page.locator('table tbody tr').getByRole('switch');

    const editDlg = page.getByRole('dialog', { name: /edit user/i });
    this.editDialog = editDlg;

    this.editUsernameInput = editDlg.getByRole('textbox', { name: /^username$/i });
    this.editEmpCodeInput = editDlg.getByRole('textbox', { name: /employee code/i });
    this.editEmailInput = editDlg.getByRole('textbox', { name: /^email$/i });
    this.editFirstNameInput = editDlg.getByRole('textbox', { name: /first name/i });
    this.editLastNameInput = editDlg.getByRole('textbox', { name: /last name/i });
    this.editDesignationInput = editDlg.getByRole('textbox', { name: /designation/i });
    this.editPrimaryRoleInput = editDlg.getByRole('textbox', { name: /primary ic-?pms role/i });
    this.editMobileInput = editDlg.getByRole('textbox', { name: /mobile/i });
    this.editDepartmentSelect = editDlg.getByRole('combobox', { name: /department/i });

    this.editPresenceSelect = editDlg.getByRole('combobox', { name: /presence status/i });
    this.editJoiningDateInput = editDlg.locator('input[type="date"]').first();
    this.editContractEndDateInput = editDlg.locator('input[type="date"]').last();

    this.editPermissionProfileSelect = editDlg.getByRole('combobox', { name: /permission profile/i });

    this.editCancelButton = editDlg.getByRole('button', { name: /^cancel$/i });
    this.editSaveButton = editDlg.getByRole('button', { name: /save changes/i });

    // New User dialog
    const newDlg = page.getByRole('dialog', { name: /new user|create user|add user/i });
    this.newUserDialog = newDlg;
    this.newUsernameInput = newDlg.getByRole('textbox', { name: /^username$/i });
    this.newEmailInput = newDlg.getByRole('textbox', { name: /^email$/i });
    this.newFirstNameInput = newDlg.getByRole('textbox', { name: /first name/i });
    this.newLastNameInput = newDlg.getByRole('textbox', { name: /last name/i });
    this.newDesignationInput = newDlg.getByRole('textbox', { name: /designation/i });
    this.newPrimaryRoleInput = newDlg.getByRole('textbox', { name: /primary ic-?pms role/i });
    this.newMobileInput = newDlg.getByRole('textbox', { name: /mobile/i });
    this.newDepartmentSelect = newDlg.getByRole('combobox', { name: /department/i });
    this.newPermissionProfileSelect = newDlg.getByRole('combobox', { name: /permission profile/i });
    this.newJoiningDateInput = newDlg.locator('input[type="date"]').first();
    this.newContractEndDateInput = newDlg.locator('input[type="date"]').last();
    this.newUserCancelButton = newDlg.getByRole('button', { name: /^cancel$/i });
    this.newUserSubmitButton = newDlg.getByRole('button', { name: /create|save/i });
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToUsers(): Promise<void> {
    await this.goto('/admin/users');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Header verifications ──────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'User Management');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
  }

  // ── Filter verifications ──────────────────────────────────────────────────
  async verifyFiltersVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyPresenceFilterButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.allPresenceButton);
    await this.verifyElementVisible(this.onSiteButton);
    await this.verifyElementVisible(this.onLeaveButton);
    await this.verifyElementVisible(this.transferredButton);
    await this.verifyElementVisible(this.releasedButton);
  }

  // ── Table verifications ───────────────────────────────────────────────────
  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Username', 'Email', 'Enabled'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyNewUserButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newUserButton);
  }

  // ── Composite verification ────────────────────────────────────────────────
  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyNewUserButtonVisible();
    await this.verifyFiltersVisible();
    await this.verifyPresenceFilterButtonsVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  // ── Row helpers ───────────────────────────────────────────────────────────
  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async getUserCountText(): Promise<string> {
    return await this.userCountLabel.textContent() ?? '';
  }

  getRowByUsername(username: string): Locator {
    return this.tableRows.filter({ hasText: username });
  }

  getRowEditButton(username: string): Locator {
    return this.getRowByUsername(username).getByRole('button', { name: 'Edit' });
  }

  getRowDeactivateButton(username: string): Locator {
    return this.getRowByUsername(username).getByRole('button', { name: /deactivate/i });
  }

  getRowEnabledToggle(username: string): Locator {
    return this.getRowByUsername(username).getByRole('switch');
  }

  // ── Search / Filter actions ───────────────────────────────────────────────
  async searchUser(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async filterByDepartment(department: string): Promise<void> {
    await this.departmentSelect.selectOption({ label: department });
    await this.page.waitForTimeout(500);
  }

  async clickPresenceFilter(filter: 'All' | 'ON SITE' | 'ON LEAVE' | 'TRANSFERRED' | 'RELEASED'): Promise<void> {
    const buttonMap: Record<string, Locator> = {
      'All': this.allPresenceButton,
      'ON SITE': this.onSiteButton,
      'ON LEAVE': this.onLeaveButton,
      'TRANSFERRED': this.transferredButton,
      'RELEASED': this.releasedButton,
    };
    await this.click(buttonMap[filter]);
    await this.page.waitForTimeout(500);
  }

  // ── Open Edit dialog ──────────────────────────────────────────────────────
  async openEditDialog(username: string): Promise<void> {
    await this.searchUser(username);
    const row = this.getRowByUsername(username);
    await this.click(row.getByRole('button', { name: 'Edit' }));
    await this.page.waitForTimeout(500);
  }

  // ── Edit dialog verifications ─────────────────────────────────────────────
  async verifyEditDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.editDialog);
  }

  async verifyEditDialogIdentityFields(): Promise<void> {
    await this.verifyElementVisible(this.editUsernameInput);
    await this.verifyElementVisible(this.editEmailInput);
    await this.verifyElementVisible(this.editFirstNameInput);
    await this.verifyElementVisible(this.editLastNameInput);
    await this.verifyElementVisible(this.editDesignationInput);
  }

  async verifyEditDialogLifecycleFields(): Promise<void> {
    await this.verifyElementVisible(this.editPresenceSelect);
    await this.verifyElementVisible(this.editJoiningDateInput);
    await this.verifyElementVisible(this.editContractEndDateInput);
  }

  async verifyEditDialogAccessFields(): Promise<void> {
    await this.verifyElementVisible(this.editPermissionProfileSelect);
  }

  async verifyEditDialogButtons(): Promise<void> {
    await this.verifyElementVisible(this.editCancelButton);
    await this.verifyElementVisible(this.editSaveButton);
  }

  // ── Edit dialog actions ───────────────────────────────────────────────────
  async editUser(username: string, data: {
    firstName?: string;
    lastName?: string;
    designation?: string;
    mobile?: string;
    department?: string;
    presenceStatus?: string;
    joiningDate?: string;
    contractEndDate?: string;
    permissionProfile?: string;
  }): Promise<void> {
    await this.openEditDialog(username);

    if (data.firstName !== undefined) {
      await this.editFirstNameInput.clear();
      await this.fill(this.editFirstNameInput, data.firstName);
    }
    if (data.lastName !== undefined) {
      await this.editLastNameInput.clear();
      await this.fill(this.editLastNameInput, data.lastName);
    }
    if (data.designation !== undefined) {
      await this.editDesignationInput.clear();
      await this.fill(this.editDesignationInput, data.designation);
    }
    if (data.mobile !== undefined) {
      await this.editMobileInput.clear();
      await this.fill(this.editMobileInput, data.mobile);
    }
    if (data.department !== undefined) {
      await this.editDepartmentSelect.selectOption({ label: data.department });
    }
    if (data.presenceStatus !== undefined) {
      await this.editPresenceSelect.selectOption({ label: data.presenceStatus });
    }
    if (data.joiningDate !== undefined) {
      await this.editJoiningDateInput.fill(data.joiningDate);
    }
    if (data.contractEndDate !== undefined) {
      await this.editContractEndDateInput.fill(data.contractEndDate);
    }
    if (data.permissionProfile !== undefined) {
      await this.editPermissionProfileSelect.selectOption({ label: data.permissionProfile });
    }

    await this.click(this.editSaveButton);
    await this.page.waitForTimeout(1000);
  }

  async cancelEditDialog(): Promise<void> {
    await this.click(this.editCancelButton);
    await this.page.waitForTimeout(300);
  }

  // ── New User ──────────────────────────────────────────────────────────────
  async clickNewUser(): Promise<void> {
    await this.click(this.newUserButton);
    await this.page.waitForTimeout(500);
  }

  async verifyNewUserDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.newUserDialog);
  }

  async verifyNewUserDialogFields(): Promise<void> {
    await this.verifyElementVisible(this.newUsernameInput);
    await this.verifyElementVisible(this.newEmailInput);
    await this.verifyElementVisible(this.newFirstNameInput);
    await this.verifyElementVisible(this.newLastNameInput);
  }

  async verifyNewUserDialogButtons(): Promise<void> {
    await this.verifyElementVisible(this.newUserCancelButton);
    await this.verifyElementVisible(this.newUserSubmitButton);
  }

  async cancelNewUserDialog(): Promise<void> {
    await this.click(this.newUserCancelButton);
    await this.page.waitForTimeout(300);
  }

  async createUser(data: {
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    designation?: string;
    primaryRole?: string;
    mobile?: string;
    department?: string;
    permissionProfile?: string;
    joiningDate?: string;
    contractEndDate?: string;
  }): Promise<void> {
    await this.clickNewUser();
    await this.fill(this.newUsernameInput, data.username);
    await this.fill(this.newEmailInput, data.email);
    if (data.firstName) await this.fill(this.newFirstNameInput, data.firstName);
    if (data.lastName) await this.fill(this.newLastNameInput, data.lastName);
    if (data.designation) await this.fill(this.newDesignationInput, data.designation);
    if (data.primaryRole) await this.fill(this.newPrimaryRoleInput, data.primaryRole);
    if (data.mobile) await this.fill(this.newMobileInput, data.mobile);
    if (data.department) await this.newDepartmentSelect.selectOption({ label: data.department });
    if (data.permissionProfile) await this.newPermissionProfileSelect.selectOption({ label: data.permissionProfile });
    if (data.joiningDate) await this.newJoiningDateInput.fill(data.joiningDate);
    if (data.contractEndDate) await this.newContractEndDateInput.fill(data.contractEndDate);
    await this.click(this.newUserSubmitButton);
    await this.page.waitForTimeout(1000);
  }

  // ── Deactivate / Enable toggle ────────────────────────────────────────────
  async deactivateUser(username: string): Promise<void> {
    await this.searchUser(username);
    await this.click(this.getRowDeactivateButton(username));
    await this.page.waitForTimeout(500);
  }

  async toggleUserEnabled(username: string): Promise<void> {
    await this.searchUser(username);
    await this.click(this.getRowEnabledToggle(username));
    await this.page.waitForTimeout(500);
  }

  // ── User visibility check ─────────────────────────────────────────────────
  async verifyUserInTable(username: string): Promise<void> {
    await this.verifyElementVisible(this.getRowByUsername(username));
  }
}
