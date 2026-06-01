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

  // ── Breadcrumb ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbAdmin: Locator;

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

    this.pageHeading = page.getByRole('heading', { level: 1, name: 'Calendars' });
    this.pageSubtitle = page.locator('p', { hasText: 'Manage global, project, and resource calendars' });

    this.newCalendarButton = page.getByRole('button', { name: 'New Calendar' });

    this.searchInput = page.getByPlaceholder('Search...');

    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');

    // Breadcrumbs are links inside the top-bar breadcrumb nav
    this.breadcrumbHome  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbAdmin = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Admin' });

    // New-calendar form (on /admin/calendars/new)
    this.codeInput            = page.getByPlaceholder('e.g., CAL-001');
    this.nameInput            = page.getByPlaceholder('e.g., Standard 9-5 Calendar');
    this.descriptionInput     = page.getByPlaceholder('Optional description');
    this.calendarTypeSelect   = page.getByRole('combobox');
    this.workDaysPerWeekInput = page.getByRole('spinbutton').first();
    this.workHoursPerDayInput = page.getByRole('spinbutton').last();
    this.createCalendarButton = page.getByRole('button', { name: 'Create Calendar' });
    this.cancelButton         = page.getByRole('button', { name: 'Cancel' });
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

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Name', 'Type', 'Hours/Day', 'Days/Week', 'Created'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyBreadcrumbVisible(): Promise<void> {
    await this.verifyElementVisible(this.breadcrumbHome);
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
    calendarType?: string;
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
      // Options are title-case: "Global", "Project", "Resource"
      const labelMap: Record<string, string> = { GLOBAL: 'Global', PROJECT: 'Project', RESOURCE: 'Resource' };
      const label = labelMap[data.calendarType] ?? data.calendarType;
      await this.calendarTypeSelect.selectOption({ label });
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
    // networkidle ensures the list has refreshed before we check for the new row
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });

    await this.verifyCalendarInTable(data.name);
  }

  async verifyCalendarInTable(name: string): Promise<void> {
    const row = this.tableRows.filter({ hasText: name });
    await this.verifyElementVisible(row);
  }

  async clickFirstPageButton(): Promise<void> {
    await this.click(this.page.getByRole('button', { name: 'First' }));
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }

  async clickLastPageButton(): Promise<void> {
    await this.click(this.page.getByRole('button', { name: 'Last' }));
    await this.page.waitForLoadState('load', { timeout: 15000 });
  }
}