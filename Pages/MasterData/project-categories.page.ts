import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectCategoriesPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Breadcrumbs ───────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ───────────────────────────────────────────────────────────────
  readonly newCategoryButton: Locator;

  // ── Cards grid ────────────────────────────────────────────────────────────
  readonly categoryCardsGrid: Locator;

  // ── Add / Edit form (inline panel, not a dialog) ──────────────────────────
  readonly createFormHeading: Locator;
  readonly editFormHeading: Locator;
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly sortOrderInput: Locator;
  readonly descriptionInput: Locator;
  readonly activeCheckbox: Locator;
  readonly createCategoryButton: Locator;
  readonly updateCategoryButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'Project Categories' });
    this.pageSubtitle = page.locator('p', { hasText: 'Manage configurable project category master data' });

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.newCategoryButton = page.getByRole('button', { name: 'New Category' });

    // Cards grid uses class space-y-2; only present after data loads (replaces loading indicator)
    this.categoryCardsGrid = page.locator('main .space-y-2');

    this.createFormHeading    = page.getByRole('heading', { level: 3, name: 'New Category' });
    this.editFormHeading      = page.getByRole('heading', { level: 3, name: 'Edit Category' });
    this.codeInput            = page.getByRole('textbox', { name: 'e.g., HIGHWAY', exact: true });
    this.nameInput            = page.getByRole('textbox', { name: 'e.g., Highway', exact: true });
    this.sortOrderInput       = page.getByRole('spinbutton');
    this.descriptionInput     = page.getByRole('textbox', { name: 'Optional description' });
    this.activeCheckbox       = page.getByRole('checkbox', { name: 'Active' });
    this.createCategoryButton = page.getByRole('button', { name: 'Create Category' });
    this.updateCategoryButton = page.getByRole('button', { name: 'Update Category' });
    this.cancelButton         = page.getByRole('button', { name: 'Cancel' });
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToProjectCategories(): Promise<void> {
    await this.goto('/admin/project-categories');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    // div.space-y-2 only appears after the API returns data (replaces the loading indicator)
    await this.categoryCardsGrid.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Page verifications ────────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyElementVisible(this.newCategoryButton);
    await this.verifyBreadcrumbVisible();
  }

  // ── Cards grid helpers ────────────────────────────────────────────────────
  getCategoryCard(code: string): Locator {
    return this.categoryCardsGrid.locator('> div').filter({ hasText: code });
  }

  async getCategoryCount(): Promise<number> {
    return await this.categoryCardsGrid.locator('> div').count();
  }

  async verifyCategoryCardVisible(code: string): Promise<void> {
    await expect(this.getCategoryCard(code)).toBeVisible({ timeout: 10000 });
  }

  async verifyCategoryCardNotVisible(code: string): Promise<void> {
    await expect(this.getCategoryCard(code)).not.toBeVisible({ timeout: 10000 });
  }

  // ── Add form ──────────────────────────────────────────────────────────────
  async clickNewCategory(): Promise<void> {
    await this.click(this.newCategoryButton);
    await this.createFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.createFormHeading);
    await this.verifyElementVisible(this.codeInput);
    await this.verifyElementVisible(this.createCategoryButton);
    await this.verifyElementVisible(this.cancelButton);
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
    if (data.active === false && await this.activeCheckbox.isChecked()) {
      await this.activeCheckbox.uncheck();
    }
  }

  async submitAddForm(): Promise<void> {
    await this.click(this.createCategoryButton);
    await expect(this.createFormHeading).not.toBeVisible({ timeout: 10000 });
  }

  async cancelForm(): Promise<void> {
    await this.click(this.cancelButton);
    await expect(this.createFormHeading).not.toBeVisible({ timeout: 5000 });
    await expect(this.editFormHeading).not.toBeVisible({ timeout: 5000 });
  }

  // ── Edit form ─────────────────────────────────────────────────────────────
  async clickEditByCode(code: string): Promise<void> {
    await this.getCategoryCard(code).getByRole('button').first().dispatchEvent('click');
    await this.editFormHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.editFormHeading);
    await this.verifyElementVisible(this.nameInput);
    await this.verifyElementVisible(this.updateCategoryButton);
    await this.verifyElementVisible(this.cancelButton);
  }

  async submitEditForm(): Promise<void> {
    await this.click(this.updateCategoryButton);
    await expect(this.editFormHeading).not.toBeVisible({ timeout: 10000 });
  }

  // ── Delete ────────────────────────────────────────────────────────────────
  async deleteCategory(code: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.getCategoryCard(code).getByRole('button').nth(1).dispatchEvent('click');
    await this.page.waitForTimeout(800);
  }
}