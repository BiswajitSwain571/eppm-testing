import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class HdsLibraryPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly tipBanner: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly newPublicationLink: Locator;
  readonly newPublicationButton: Locator;

  // ── Empty state ────────────────────────────────────────────────────────────
  readonly emptyStateHeading: Locator;
  readonly emptyStateAddButton: Locator;

  // ── Publications table ─────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'HDS Library' });
    this.pageSubtitle = page.locator('p').filter({ hasText: /Highway design standards indexed/i }).first();
    this.tipBanner    = page.locator('*').filter({ hasText: 'Tip · HDS Library' }).first();

    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    this.newPublicationLink   = page.getByRole('link', { name: 'New publication' });
    this.newPublicationButton = page.getByRole('button', { name: /New publication/i });

    this.emptyStateHeading  = page.getByRole('heading', { level: 3, name: 'No publications yet' });
    this.emptyStateAddButton = page.getByRole('button', { name: '+ New publication' });

    this.table        = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows    = page.locator('table tbody tr');
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateToHdsLibrary(): Promise<void> {
    await this.goto('/admin/hds-library');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.pageHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async clickNewPublication(): Promise<void> {
    await this.click(this.newPublicationLink);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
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
    await this.verifyElementVisible(this.newPublicationLink);
    await this.verifyBreadcrumbVisible();
  }

  async verifyEmptyState(): Promise<void> {
    await this.verifyElementVisible(this.emptyStateHeading);
    await this.verifyElementVisible(this.emptyStateAddButton);
  }

  // ── Table helpers ──────────────────────────────────────────────────────────

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async verifyPublicationVisible(titleOrCode: string): Promise<void> {
    await expect(this.tableRows.filter({ hasText: titleOrCode })).toBeVisible({ timeout: 10000 });
  }

  async verifyPublicationAbsent(titleOrCode: string): Promise<void> {
    await expect(this.tableRows.filter({ hasText: titleOrCode })).not.toBeVisible({ timeout: 10000 });
  }

  async clickEmptyStateAddButton(): Promise<void> {
    await this.click(this.emptyStateAddButton);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }
}
