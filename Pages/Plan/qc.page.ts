import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class QCPage extends BasePage {
  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbQC: Locator;

  // ── Project list toolbar ───────────────────────────────────────────────────
  readonly searchInput: Locator;
  readonly statusFilter: Locator;
  readonly priorityFilter: Locator;

  // ── Project list table ─────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly rowCount: Locator;

  // ── Project detail — tabs ──────────────────────────────────────────────────
  readonly allProjectsLink: Locator;
  readonly testRecordsTab: Locator;
  readonly testTypesMasterTab: Locator;
  readonly dashboardTab: Locator;

  // ── Test Records tab ───────────────────────────────────────────────────────
  readonly activityFilter: Locator;
  readonly outcomeFilter: Locator;
  readonly dateFromInput: Locator;
  readonly dateToInput: Locator;
  readonly newSessionButton: Locator;
  readonly emptySessionsHeading: Locator;

  // ── New Session dialog ─────────────────────────────────────────────────────
  readonly sessionDialog: Locator;
  readonly sessionDialogHeading: Locator;
  readonly sessionActivityButton: Locator;
  readonly sessionDateInput: Locator;
  readonly sessionChainageFrom: Locator;
  readonly sessionChainageTo: Locator;
  readonly sessionAddRowButton: Locator;
  readonly sessionSaveButton: Locator;
  readonly sessionCancelButton: Locator;
  readonly sessionCloseButton: Locator;
  readonly sessionTestTable: Locator;

  // ── Test Types (Master) tab ────────────────────────────────────────────────
  readonly testTypesHeading: Locator;
  readonly addTypeButton: Locator;
  readonly emptyTestTypesHeading: Locator;

  // ── Dashboard tab ──────────────────────────────────────────────────────────
  readonly dashboardDateFrom: Locator;
  readonly dashboardDateTo: Locator;
  readonly dashboardActivityFilter: Locator;
  readonly dashboardPassButton: Locator;
  readonly dashboardFailButton: Locator;
  readonly dashboardRepeatButton: Locator;
  readonly statTotalTests: Locator;
  readonly statPass: Locator;
  readonly statFail: Locator;
  readonly statRepeat: Locator;
  readonly statPassRate: Locator;
  readonly statToday: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.getByRole('heading', { level: 1, name: 'Quality Control' });

    this.breadcrumbHome = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbQC   = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'QC' });

    // Project list toolbar
    this.searchInput    = page.getByRole('textbox', { name: /search by code or name/i });
    this.statusFilter   = page.locator('select').nth(0);
    this.priorityFilter = page.locator('select').nth(1);

    // Project list table
    this.table       = page.getByRole('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows   = page.locator('table tbody tr');
    this.rowCount    = page.locator('*').filter({ hasText: /\d+ rows/ }).last();

    // Project detail navigation
    this.allProjectsLink    = page.getByRole('link', { name: 'All projects' });
    this.testRecordsTab     = page.getByRole('button', { name: 'Test Records' });
    this.testTypesMasterTab = page.getByRole('button', { name: 'Test Types (Master)' });
    this.dashboardTab       = page.getByRole('button', { name: 'Dashboard' });

    // Test Records toolbar
    this.activityFilter    = page.locator('select').filter({ hasText: /All activities/i }).first();
    this.outcomeFilter     = page.locator('select').filter({ hasText: /^All$/i }).first();
    this.dateFromInput     = page.locator('input[type="date"]').nth(0);
    this.dateToInput       = page.locator('input[type="date"]').nth(1);
    this.newSessionButton  = page.getByRole('button', { name: 'New Session' });
    this.emptySessionsHeading = page.getByRole('heading', { level: 3, name: 'No QC sessions' });

    // New Session dialog
    this.sessionDialog        = page.getByRole('dialog', { name: 'New QC Session' });
    this.sessionDialogHeading = this.sessionDialog.getByRole('heading', { level: 2, name: 'New QC Session' });
    this.sessionActivityButton = this.sessionDialog.getByRole('button', { name: /Select activity/i });
    this.sessionDateInput      = this.sessionDialog.getByRole('textbox').filter({ hasText: '' }).first();
    this.sessionChainageFrom   = this.sessionDialog.getByRole('textbox', { name: '45+000' });
    this.sessionChainageTo     = this.sessionDialog.getByRole('textbox', { name: '46+000' });
    this.sessionAddRowButton   = this.sessionDialog.getByRole('button', { name: 'Add Row' });
    this.sessionSaveButton     = this.sessionDialog.getByRole('button', { name: 'Save Session' });
    this.sessionCancelButton   = this.sessionDialog.getByRole('button', { name: 'Cancel' });
    this.sessionCloseButton    = this.sessionDialog.getByRole('button', { name: 'Close' });
    this.sessionTestTable      = this.sessionDialog.getByRole('table');

    // Test Types (Master) tab
    this.testTypesHeading      = page.getByRole('heading', { level: 3, name: 'Test Types' });
    this.addTypeButton         = page.getByRole('button', { name: 'Add Type' });
    this.emptyTestTypesHeading = page.getByRole('heading', { level: 3, name: 'No test types' });

    // Dashboard tab
    this.dashboardDateFrom       = page.locator('input[type="date"]').nth(0);
    this.dashboardDateTo         = page.locator('input[type="date"]').nth(1);
    this.dashboardActivityFilter = page.getByRole('button', { name: /All activities/i });
    this.dashboardPassButton     = page.getByRole('button', { name: 'PASS' });
    this.dashboardFailButton     = page.getByRole('button', { name: 'FAIL' });
    this.dashboardRepeatButton   = page.getByRole('button', { name: 'REPEAT' });
    this.statTotalTests  = page.locator('*').filter({ hasText: /^Total Tests$/ }).first();
    this.statPass        = page.locator('*').filter({ hasText: /^Pass$/ }).first();
    this.statFail        = page.locator('*').filter({ hasText: /^Fail$/ }).first();
    this.statRepeat      = page.locator('*').filter({ hasText: /^Repeat$/ }).first();
    this.statPassRate    = page.locator('*').filter({ hasText: /^Pass Rate %$/ }).first();
    this.statToday       = page.locator('*').filter({ hasText: /^Today$/ }).first();
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateToQC(): Promise<void> {
    await this.goto('/qc');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.table.waitFor({ state: 'visible', timeout: 15000 });
  }

  async openProject(codeOrName: string): Promise<void> {
    await this.tableRows.filter({ hasText: codeOrName }).getByRole('link').first().click();
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.testRecordsTab.waitFor({ state: 'visible', timeout: 15000 });
  }

  async goBackToAllProjects(): Promise<void> {
    await this.click(this.allProjectsLink);
    await this.table.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Tab navigation ─────────────────────────────────────────────────────────

  async clickTestRecordsTab(): Promise<void> {
    await this.click(this.testRecordsTab);
    await this.newSessionButton.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickTestTypesMasterTab(): Promise<void> {
    await this.click(this.testTypesMasterTab);
    await this.testTypesHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickDashboardTab(): Promise<void> {
    await this.click(this.dashboardTab);
    await this.statTotalTests.waitFor({ state: 'visible', timeout: 10000 });
  }

  // ── Page verifications ─────────────────────────────────────────────────────

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyProjectListElements(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyElementVisible(this.searchInput);
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  async verifyProjectDetailTabs(): Promise<void> {
    await this.verifyElementVisible(this.testRecordsTab);
    await this.verifyElementVisible(this.testTypesMasterTab);
    await this.verifyElementVisible(this.dashboardTab);
  }

  // ── Project list filters ───────────────────────────────────────────────────

  async searchProject(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(400);
  }

  async filterByStatus(status: string): Promise<void> {
    await this.statusFilter.selectOption(status);
    await this.page.waitForTimeout(400);
  }

  async filterByPriority(priority: string): Promise<void> {
    await this.priorityFilter.selectOption(priority);
    await this.page.waitForTimeout(400);
  }

  // ── Table helpers ──────────────────────────────────────────────────────────

  getRowByCode(code: string): Locator {
    return this.tableRows.filter({ hasText: code });
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async verifyRowVisible(codeOrName: string): Promise<void> {
    await expect(this.tableRows.filter({ hasText: codeOrName })).toBeVisible({ timeout: 10000 });
  }

  // ── New Session dialog ─────────────────────────────────────────────────────

  async openNewSessionDialog(): Promise<void> {
    await this.click(this.newSessionButton);
    await this.sessionDialogHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async closeSessionDialog(): Promise<void> {
    await this.click(this.sessionCloseButton);
    await expect(this.sessionDialog).not.toBeVisible({ timeout: 5000 });
  }

  async cancelSessionDialog(): Promise<void> {
    await this.click(this.sessionCancelButton);
    await expect(this.sessionDialog).not.toBeVisible({ timeout: 5000 });
  }

  async verifySessionDialogVisible(): Promise<void> {
    await this.verifyElementVisible(this.sessionDialogHeading);
    await this.verifyElementVisible(this.sessionActivityButton);
    await this.verifyElementVisible(this.sessionSaveButton);
    await this.verifyElementVisible(this.sessionTestTable);
  }

  // ── Dashboard stat helpers ─────────────────────────────────────────────────

  async verifyDashboardStatsVisible(): Promise<void> {
    await this.verifyElementVisible(this.statTotalTests);
    await this.verifyElementVisible(this.statPass);
    await this.verifyElementVisible(this.statFail);
    await this.verifyElementVisible(this.statRepeat);
    await this.verifyElementVisible(this.statPassRate);
    await this.verifyElementVisible(this.statToday);
  }
}
