import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class CalendarsPage extends BasePage {
  // ── Page header ──────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Actions ───────────────────────────────────────────────────────────────
  readonly newCalendarButton: Locator;

  // ── Search ────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Table ─────────────────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── Pagination (only rendered when record count exceeds page size) ─────────
  readonly firstPageButton: Locator;
  readonly lastPageButton: Locator;

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbAdmin: Locator;
  readonly breadcrumbDashboard: Locator;

  // ── New Calendar form ─────────────────────────────────────────────────────
  readonly codeInput: Locator;
  readonly nameInput: Locator;
  readonly descriptionInput: Locator;
  readonly calendarTypeSelect: Locator;
  readonly workDaysPerWeekInput: Locator;
  readonly workHoursPerDayInput: Locator;
  readonly createCalendarButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();

    this.newCalendarButton = page.locator('button', { hasText: 'New Calendar' });

    this.searchInput = page.locator('input[placeholder="Search..."]');

    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');

    this.firstPageButton = page.locator('button:has-text("First")');
    this.lastPageButton = page.locator('button:has-text("Last")');

    this.breadcrumbDashboard = page.locator('a[href="/"]').last();
    this.breadcrumbAdmin = page.locator('a[href="/admin"]');

    this.codeInput = page.locator('input[name="code"]');
    this.nameInput = page.locator('input[name="name"]');
    this.descriptionInput = page.locator('input[name="description"]');
    this.calendarTypeSelect = page.locator('select[name="calendarType"]');
    this.workDaysPerWeekInput = page.locator('input[name="standardWorkDaysPerWeek"]');
    this.workHoursPerDayInput = page.locator('input[name="standardWorkHoursPerDay"]');
    this.createCalendarButton = page.locator('button:has-text("Create Calendar")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
  }

  async navigateToCalendars(): Promise<void> {
    await this.goto('/admin/calendars');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Calendars');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Manage global, project, and resource calendars');
  }

  async verifyNewCalendarButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newCalendarButton);
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async searchCalendar(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async clickNewCalendarButton(): Promise<void> {
    await this.click(this.newCalendarButton);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Name', 'Type', 'Hours/Day', 'Days/Week', 'Created'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyPaginationVisible(): Promise<void> {
    await this.verifyElementVisible(this.firstPageButton);
    await this.verifyElementVisible(this.lastPageButton);
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbDashboard);
    await this.verifyElementVisible(this.breadcrumbAdmin);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewCalendarButtonVisible();
    await this.verifySearchInputVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
    await this.verifyBreadcrumbVisible();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async getCalendarNameByRow(rowIndex: number): Promise<string> {
    return this.getText(this.tableRows.nth(rowIndex).locator('td').first());
  }

  async createNewCalendar(data: {
    code: string;
    name: string;
    description?: string;
    calendarType?: 'GLOBAL' | 'PROJECT' | 'RESOURCE';
    workDaysPerWeek?: number;
    workHoursPerDay?: number;
  }): Promise<void> {
    await this.click(this.newCalendarButton);
    await this.page.waitForLoadState('load', { timeout: 15000 });

    await this.fill(this.codeInput, data.code);
    await this.fill(this.nameInput, data.name);

    if (data.description) {
      await this.fill(this.descriptionInput, data.description);
    }

    if (data.calendarType) {
      await this.calendarTypeSelect.selectOption(data.calendarType);
    }

    if (data.workDaysPerWeek !== undefined) {
      await this.workDaysPerWeekInput.clear();
      await this.fill(this.workDaysPerWeekInput, String(data.workDaysPerWeek));
    }

    if (data.workHoursPerDay !== undefined) {
      await this.workHoursPerDayInput.clear();
      await this.fill(this.workHoursPerDayInput, String(data.workHoursPerDay));
    }

    await this.click(this.createCalendarButton);
    await this.page.waitForLoadState('load', { timeout: 15000 });

    await this.verifyCalendarInTable(data.name);
  }

  async verifyCalendarInTable(name: string): Promise<void> {
    const row = this.tableRows.filter({ hasText: name });
    await this.verifyElementVisible(row);
  }

  async clickNewCalendar(): Promise<void> {
    await this.click(this.newCalendarButton);
    await this.page.waitForTimeout(500);
  }

  async clickFirstPageButton(): Promise<void> {
    await this.click(this.firstPageButton);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async clickLastPageButton(): Promise<void> {
    await this.click(this.lastPageButton);
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }
}
