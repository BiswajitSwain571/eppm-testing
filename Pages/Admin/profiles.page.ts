import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProfilesPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ───────────────────────────────────────────────────────────────
  readonly newProfileLink: Locator;
  readonly searchInput: Locator;

  // ── Table ─────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly rowCountText: Locator;

  // ── Profile form (New / Edit — separate route pages) ─────────────────────
  readonly formHeading: Locator;
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  // Description has no placeholder; it is the 3rd textbox on the form (Code → Name → Description)
  readonly descriptionInput: Locator;
  readonly mapsToRoleSelect: Locator;
  readonly permissionsCounter: Locator;
  readonly selectAllPermissionsButton: Locator;
  readonly clearAllPermissionsButton: Locator;
  readonly createProfileButton: Locator;
  readonly saveChangesButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.locator('h1', { hasText: 'Permission Profiles' });
    this.pageSubtitle = page.locator('p', { hasText: 'Each user is assigned exactly one profile' });

    this.breadcrumbHome  = page.locator('nav[aria-label="Breadcrumbs"] a[href="/"]');
    this.breadcrumbAdmin = page.locator('nav[aria-label="Breadcrumbs"] a[href="/admin"]');

    this.newProfileLink = page.locator('a', { hasText: 'New Profile' });
    this.searchInput    = page.getByPlaceholder('Search...');

    this.table        = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');
    this.rowCountText = page.locator('text=/\\d+ rows/');

    this.formHeading              = page.locator('h1').filter({ hasText: /^(New|Edit) Profile/ });
    this.codeInput                = page.getByPlaceholder('e.g. SAFETY_OFFICER');
    this.nameInput                = page.getByPlaceholder('e.g. Site Safety Officer');
    this.descriptionInput         = page.getByRole('textbox').nth(2);
    this.mapsToRoleSelect         = page.getByRole('combobox');
    this.permissionsCounter       = page.locator('p', { hasText: /\d+ of \d+ selected/ });
    this.selectAllPermissionsButton = page.locator('button', { hasText: 'Select all' }).first();
    this.clearAllPermissionsButton  = page.locator('button', { hasText: 'Clear all' });
    this.createProfileButton      = page.locator('button', { hasText: 'Create profile' });
    this.saveChangesButton        = page.locator('button', { hasText: 'Save changes' });
    this.cancelButton             = page.locator('button', { hasText: 'Cancel' });
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToProfiles(): Promise<void> {
    await this.goto('/admin/profiles');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async navigateToNewProfilePage(): Promise<void> {
    await this.goto('/admin/profiles/new');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Page header verifications ─────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Permission Profiles');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Each user is assigned exactly one profile');
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  // ── Toolbar verifications ─────────────────────────────────────────────────
  async verifyNewProfileLinkVisible(): Promise<void> {
    await this.verifyElementVisible(this.newProfileLink);
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  // ── Table verifications ───────────────────────────────────────────────────
  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Name', 'Description', 'Permissions', 'Maps to Role', 'System', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyRowCountVisible(): Promise<void> {
    await this.verifyElementVisible(this.rowCountText);
  }

  // ── Composite verification ────────────────────────────────────────────────
  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyBreadcrumbVisible();
    await this.verifyNewProfileLinkVisible();
    await this.verifySearchInputVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
    await this.verifyRowCountVisible();
  }

  // ── Row helpers ───────────────────────────────────────────────────────────
  getProfileRow(identifier: string): Locator {
    return this.tableRows.filter({ hasText: identifier });
  }

  getEditButton(identifier: string): Locator {
    return this.getProfileRow(identifier).locator('button', { hasText: 'Edit' });
  }

  getDeleteButton(identifier: string): Locator {
    return this.getProfileRow(identifier).locator('button', { hasText: 'Delete' });
  }

  async verifyProfileInTable(identifier: string): Promise<void> {
    await this.verifyElementVisible(this.getProfileRow(identifier));
  }

  async verifyProfileNotInTable(identifier: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.getProfileRow(identifier)).not.toBeVisible({ timeout: 15000 });
  }

  async verifyDeleteButtonDisabled(identifier: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.getDeleteButton(identifier)).toBeDisabled();
  }

  async getTableRowCount(): Promise<number> {
    return this.tableRows.count();
  }

  // ── Toolbar actions ───────────────────────────────────────────────────────
  async clickNewProfileLink(): Promise<void> {
    await this.click(this.newProfileLink);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async searchProfiles(text: string): Promise<void> {
    await this.fill(this.searchInput, text);
    await this.page.waitForTimeout(500);
  }

  // ── Form verifications ────────────────────────────────────────────────────
  async verifyNewProfileFormVisible(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.page).toHaveURL(/.*\/admin\/profiles\/new/);
    await this.verifyElementVisible(this.page.locator('h1', { hasText: 'New Profile' }));
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.nameInput);
  }

  async verifyFormFields(): Promise<void> {
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.mapsToRoleSelect);
    await this.verifyElementVisible(this.permissionsCounter);
    await this.verifyElementVisible(this.selectAllPermissionsButton);
    await this.verifyElementVisible(this.clearAllPermissionsButton);
  }

  // ── Form actions ──────────────────────────────────────────────────────────
  async fillProfileForm(data: {
    code?: string;
    name?: string;
    description?: string;
    mapsToRole?: string;
  }): Promise<void> {
    if (data.code !== undefined) {
      await this.fill(this.codeInput, data.code);
    }
    if (data.name !== undefined) {
      await this.nameInput.clear();
      await this.fill(this.nameInput, data.name);
    }
    if (data.description !== undefined) {
      await this.descriptionInput.clear();
      await this.fill(this.descriptionInput, data.description);
    }
    if (data.mapsToRole !== undefined) {
      await this.selectOption(this.mapsToRoleSelect, data.mapsToRole);
    }
  }

  async submitNewProfile(): Promise<void> {
    await this.click(this.createProfileButton);
    await this.page.waitForURL('**/admin/profiles', { timeout: 15000 });
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async saveProfileChanges(): Promise<void> {
    await this.click(this.saveChangesButton);
    await this.page.waitForURL('**/admin/profiles', { timeout: 15000 });
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async cancelProfileForm(): Promise<void> {
    await this.click(this.cancelButton);
    await this.page.waitForURL('**/admin/profiles', { timeout: 15000 });
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  // ── Combined CRUD helpers ─────────────────────────────────────────────────
  async createProfile(data: {
    code: string;
    name: string;
    description?: string;
    mapsToRole?: string;
  }): Promise<void> {
    await this.navigateToNewProfilePage();
    await this.verifyElementVisible(this.codeInput);
    await this.fillProfileForm(data);
    await this.submitNewProfile();
  }

  async editProfile(identifier: string, updates: {
    name?: string;
    description?: string;
    mapsToRole?: string;
  }): Promise<void> {
    await this.click(this.getEditButton(identifier));
    await this.page.waitForLoadState('load', { timeout: 15000 });
    await this.fillProfileForm(updates);
    await this.saveProfileChanges();
  }

  async deleteProfile(identifier: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.click(this.getDeleteButton(identifier));
    await this.page.waitForTimeout(2000);
  }
}