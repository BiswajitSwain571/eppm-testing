import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectCategoriesPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ───────────────────────────────────────────────────────────────
  readonly newCategoryButton: Locator;

  // ── Cards grid ────────────────────────────────────────────────────────────
  readonly categoryCardsGrid: Locator;

  // ── New / Edit category form (inline side panel) ──────────────────────────
  readonly createFormHeading: Locator;
  readonly editFormHeading: Locator;
  readonly formCloseButton: Locator;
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

    this.pageHeading  = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();

    this.breadcrumbHome  = page.locator('nav[aria-label="Breadcrumbs"] a[href="/"]');
    this.breadcrumbAdmin = page.locator('nav[aria-label="Breadcrumbs"] a[href="/admin"]');

    this.newCategoryButton = page.locator('button', { hasText: 'New Category' });

    // The cards grid is always the last direct-child div of the page wrapper
    this.categoryCardsGrid = page.locator('main > div > div').last();

    this.createFormHeading    = page.locator('h3', { hasText: 'New Category' });
    this.editFormHeading      = page.locator('h3', { hasText: 'Edit Category' });
    this.formCloseButton      = page.locator('h3').filter({ hasText: /(New|Edit) Category/ }).locator('xpath=following-sibling::button');
    this.codeInput            = page.getByPlaceholder('e.g., HIGHWAY', { exact: true });
    this.nameInput            = page.getByPlaceholder('e.g., Highway', { exact: true });
    this.sortOrderInput       = page.locator('input[type="number"]');
    this.descriptionInput     = page.getByPlaceholder('Optional description');
    this.activeCheckbox       = page.getByRole('checkbox', { name: 'Active' });
    this.createCategoryButton = page.locator('button', { hasText: 'Create Category' });
    this.updateCategoryButton = page.locator('button', { hasText: 'Update Category' });
    this.cancelButton         = page.locator('button', { hasText: 'Cancel' });
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToProjectCategories(): Promise<void> {
    await this.goto('/admin/project-categories');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Header verifications ──────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Project Categories');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Manage configurable project category master data');
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  // ── Toolbar verifications ─────────────────────────────────────────────────
  async verifyNewCategoryButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newCategoryButton);
  }

  // ── Composite verification ────────────────────────────────────────────────
  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewCategoryButtonVisible();
    await this.verifyBreadcrumbVisible();
  }

  // ── Cards grid helpers ────────────────────────────────────────────────────
  getCategoryCard(identifier: string): Locator {
    return this.categoryCardsGrid.locator('xpath=./div').filter({ hasText: identifier }).first();
  }

  getCategoryEditButton(identifier: string): Locator {
    return this.getCategoryCard(identifier).locator('button').first();
  }

  getCategoryDeleteButton(identifier: string): Locator {
    return this.getCategoryCard(identifier).locator('button').nth(1);
  }

  async verifyCategoryCardVisible(identifier: string): Promise<void> {
    await this.verifyElementVisible(this.getCategoryCard(identifier));
  }

  async verifyCategoryCardNotVisible(identifier: string): Promise<void> {
    await expect(this.getCategoryCard(identifier)).not.toBeVisible({ timeout: 15000 });
  }

  async verifyCategoryCardsVisible(): Promise<void> {
    const count = await this.categoryCardsGrid.locator('> div').count();
    expect(count).toBeGreaterThan(0);
  }

  async getCategoryCount(): Promise<number> {
    return this.categoryCardsGrid.locator('> div').count();
  }

  // ── Toolbar actions ───────────────────────────────────────────────────────
  async clickNewCategory(): Promise<void> {
    await this.click(this.newCategoryButton);
    await this.page.waitForTimeout(300);
  }

  // ── Form verifications ────────────────────────────────────────────────────
  async verifyFormOpen(): Promise<void> {
    await this.verifyElementVisible(this.createFormHeading);
    await this.verifyElementVisible(this.codeInput);
  }

  async verifyEditFormOpen(): Promise<void> {
    await this.verifyElementVisible(this.editFormHeading);
    await this.verifyElementVisible(this.nameInput);
  }

  async verifyFormClosed(): Promise<void> {
    await expect(this.createFormHeading).not.toBeVisible();
    await expect(this.editFormHeading).not.toBeVisible();
  }

  // ── Form actions ──────────────────────────────────────────────────────────
  async fillCategoryForm(data: {
    code: string;
    name: string;
    description?: string;
    sortOrder?: number;
    active?: boolean;
  }): Promise<void> {
    await this.fill(this.codeInput, data.code);
    await this.fill(this.nameInput, data.name);
    if (data.description) {
      await this.fill(this.descriptionInput, data.description);
    }
    if (data.sortOrder !== undefined) {
      await this.sortOrderInput.clear();
      await this.fill(this.sortOrderInput, String(data.sortOrder));
    }
    if (data.active === false && await this.activeCheckbox.isChecked()) {
      await this.activeCheckbox.uncheck();
    }
  }

  async submitCategoryForm(): Promise<void> {
    await this.click(this.createCategoryButton);
    await this.page.waitForTimeout(1000);
  }

  async cancelCategoryForm(): Promise<void> {
    await this.click(this.cancelButton);
    await this.page.waitForTimeout(300);
  }

  async createCategory(data: {
    code: string;
    name: string;
    description?: string;
    sortOrder?: number;
  }): Promise<void> {
    await this.clickNewCategory();
    await this.verifyFormOpen();
    await this.fillCategoryForm(data);
    await this.submitCategoryForm();
  }

  async editCategory(identifier: string, newData: {
    name?: string;
    description?: string;
    sortOrder?: number;
  }): Promise<void> {
    await this.click(this.getCategoryEditButton(identifier));
    await this.page.waitForTimeout(300);
    await this.verifyEditFormOpen();
    if (newData.name !== undefined) {
      await this.nameInput.clear();
      await this.fill(this.nameInput, newData.name);
    }
    if (newData.description !== undefined) {
      await this.descriptionInput.clear();
      await this.fill(this.descriptionInput, newData.description);
    }
    if (newData.sortOrder !== undefined) {
      await this.sortOrderInput.clear();
      await this.fill(this.sortOrderInput, String(newData.sortOrder));
    }
    await this.click(this.updateCategoryButton);
    await this.page.waitForTimeout(1000);
  }

  async deleteCategory(identifier: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.click(this.getCategoryDeleteButton(identifier));
    await this.page.waitForTimeout(2000);
  }
}
