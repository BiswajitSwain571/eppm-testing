import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

/**
 * Reusable table utilities — sort and pagination.
 *
 * Pagination locators use selectors that are consistent across all pages,
 * so they live here once rather than being redeclared in every page object.
 *
 * Sort methods still accept Locator parameters because column headers are
 * page-specific. Pass the header/cell locators from your page object.
 */
export class TableComponent extends BasePage {
  // ── Pagination locators (shared across all pages) ─────────────────────────
  readonly perPageSelect: Locator;
  readonly firstPageButton: Locator;
  readonly prevPageButton: Locator;
  readonly nextPageButton: Locator;
  readonly lastPageButton: Locator;
  readonly pageIndicator: Locator;
  readonly rowCountIndicator: Locator;

  constructor(page: Page) {
    super(page);
    this.perPageSelect     = page.locator('select').first();
    this.firstPageButton   = page.locator('button:has-text("First")');
    this.prevPageButton    = page.locator('button:has(svg.lucide-chevron-left)');
    this.nextPageButton    = page.locator('button:has(svg.lucide-chevron-right)');
    this.lastPageButton    = page.locator('button:has-text("Last")');
    this.pageIndicator     = page.locator('span').filter({ hasText: /^\d+ \/ \d+$/ });
    this.rowCountIndicator = page.locator('span').filter({ hasText: /\d+.+of \d+/ });
  }

  // ── Sort ───────────────────────────────────────────────────────────────────

  async getColumnValues(cells: Locator): Promise<string[]> {
    const texts = await cells.allTextContents();
    return texts.map(t => t.trim()).filter(Boolean);
  }

  async clickColumnHeader(header: Locator): Promise<void> {
    await this.click(header);
    await this.page.waitForTimeout(500);
  }

  // opacity-30 = inactive (default), opacity-100 = active sort column
  async verifySortIconActive(header: Locator): Promise<void> {
    await this.verifyElementVisible(header.locator('svg.opacity-100'));
  }

  async verifySortIconInactive(header: Locator): Promise<void> {
    await this.verifyElementVisible(header.locator('svg.opacity-30'));
  }

  async verifySortIconPresent(header: Locator): Promise<void> {
    await this.verifyElementVisible(header.locator('svg.lucide-arrow-up-down'));
  }

  async verifySortIconAbsent(header: Locator): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(header.locator('svg.lucide-arrow-up-down')).not.toBeVisible();
  }

  async verifyColumnSortedAscending(cells: Locator): Promise<void> {
    const { expect } = await import('@playwright/test');
    const values = await this.getColumnValues(cells);
    const sorted = [...values].sort((a, b) =>
      a.localeCompare(b, undefined, { sensitivity: 'base' })
    );
    expect(values).toEqual(sorted);
  }

  async verifyColumnSortedDescending(cells: Locator): Promise<void> {
    const { expect } = await import('@playwright/test');
    const values = await this.getColumnValues(cells);
    const sorted = [...values].sort((a, b) =>
      b.localeCompare(a, undefined, { sensitivity: 'base' })
    );
    expect(values).toEqual(sorted);
  }

  // ── Pagination — navigation ───────────────────────────────────────────────

  async clickFirstPage(btn?: Locator): Promise<void> {
    await this.click(btn ?? this.firstPageButton);
    await this.page.waitForTimeout(500);
  }

  async clickPrevPage(btn?: Locator): Promise<void> {
    await this.click(btn ?? this.prevPageButton);
    await this.page.waitForTimeout(500);
  }

  async clickNextPage(btn?: Locator): Promise<void> {
    await this.click(btn ?? this.nextPageButton);
    await this.page.waitForTimeout(500);
  }

  async clickLastPage(btn?: Locator): Promise<void> {
    await this.click(btn ?? this.lastPageButton);
    await this.page.waitForTimeout(500);
  }

  // ── Pagination — button state ─────────────────────────────────────────────

  async verifyButtonDisabled(btn: Locator): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(btn).toBeDisabled();
  }

  async verifyButtonEnabled(btn: Locator): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(btn).toBeEnabled();
  }

  // ── Pagination — indicators ───────────────────────────────────────────────

  async verifyPageIndicatorText(expected: string): Promise<void> {
    await this.verifyText(this.pageIndicator, expected);
  }

  async getPageIndicatorText(indicator?: Locator): Promise<string> {
    return ((await (indicator ?? this.pageIndicator).textContent()) ?? '').trim();
  }

  async verifyRowCountText(pattern: RegExp): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.rowCountIndicator).toHaveText(pattern);
  }

  // ── Pagination — per-page selector ───────────────────────────────────────

  async verifyPerPageOptions(select: Locator, expectedOptions: string[]): Promise<void> {
    const { expect } = await import('@playwright/test');
    const options = await select.locator('option').allTextContents();
    for (const opt of expectedOptions) {
      expect(options).toContain(opt);
    }
  }

  async selectPerPage(value: string): Promise<void> {
    await this.selectOption(this.perPageSelect, value);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  // ── Row count ─────────────────────────────────────────────────────────────

  async verifyRowCount(rows: Locator, expectedCount: number): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(rows).toHaveCount(expectedCount);
  }

  async verifyRowCountAtMost(rows: Locator, max: number): Promise<void> {
    const { expect } = await import('@playwright/test');
    const count = await rows.count();
    expect(count).toBeLessThanOrEqual(max);
  }

  async getRowCount(rows: Locator): Promise<number> {
    return rows.count();
  }
}
