import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectsPage extends BasePage {
  // ── Projects list ─────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly newProjectLink: Locator;
  readonly archivedLink: Locator;
  readonly exportCsvButton: Locator;
  readonly searchInput: Locator;
  readonly statusSelect: Locator;
  readonly prioritySelect: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  // ── New project form (at /projects/new) ───────────────────────────────
  readonly newProjectCodeInput: Locator;
  readonly newProjectNameInput: Locator;
  readonly newProjectDescriptionInput: Locator;
  readonly newProjectStartDateInput: Locator;
  readonly newProjectFinishDateInput: Locator;
  readonly newProjectPrioritySelect: Locator;
  readonly newProjectStatusSelect: Locator;
  readonly newProjectEpsNodeInput: Locator;
  readonly newProjectObsNodeInput: Locator;
  readonly newProjectCalendarSelect: Locator;
  readonly newProjectSubmitButton: Locator;
  readonly newProjectCancelButton: Locator;
  readonly successToast: Locator;

  // ── Delete confirmation dialog ─────────────────────────────────────────
  readonly confirmDeleteButton: Locator;

  constructor(page: Page) {
    super(page);

    // ── Projects list ──────────────────────────────────────────────────
    this.pageHeading    = page.locator('h1');
    this.pageSubtitle   = page.locator('p').first();
    this.newProjectLink = page.locator('a[href="/projects/new"]').last();
    this.archivedLink   = page.locator('a[href="/projects/archived"]');
    this.exportCsvButton = page.locator('button', { hasText: 'Export CSV' });
    this.searchInput    = page.locator('input[placeholder="Search by code or name…"]');
    this.statusSelect   = page.locator('select').nth(0);
    this.prioritySelect = page.locator('select').nth(1);
    this.table          = page.locator('table');
    this.tableHeaders   = page.locator('table thead th');
    this.tableRows      = page.locator('table tbody tr');

    // ── New project form ───────────────────────────────────────────────
    this.newProjectCodeInput        = page.locator('input[name="code"], input[placeholder*="PROJ-"]').first();
    this.newProjectNameInput        = page.locator('input[name="name"], input[placeholder*="Website Redesign"]').first();
    this.newProjectDescriptionInput = page.locator('textarea[name="description"], textarea[placeholder*="description" i]').first();
    this.newProjectStartDateInput   = page.locator('input[name="plannedStartDate"], input[name="startDate"]').first();
    this.newProjectFinishDateInput  = page.locator('input[name="plannedFinishDate"], input[name="finishDate"]').first();
    this.newProjectPrioritySelect   = page.locator('select[name="priority"]').first();
    this.newProjectStatusSelect     = page.locator('select[name="status"]').first();
    // EPS / OBS are button-triggered comboboxes (from codegen: getByRole('button', { name: 'Search EPS nodes...' }))
    this.newProjectEpsNodeInput     = page.getByRole('button', { name: /Search EPS nodes/i });
    this.newProjectObsNodeInput     = page.getByRole('button', { name: /Search OBS nodes/i });
    this.newProjectCalendarSelect   = page.locator('select[name="calendarId"], select[name="calendar"]').first();
    this.newProjectSubmitButton     = page.getByRole('button', { name: 'Create Project' });
    this.newProjectCancelButton     = page.locator('button:has-text("Cancel")').first();

    // ── Toast & confirm dialog ─────────────────────────────────────────
    this.successToast = page.locator('[role="status"], [role="alert"], .toast, .notification').filter({ hasText: /success/i });
    this.confirmDeleteButton = page.locator(
      'button:has-text("Confirm"), button:has-text("Delete"), button:has-text("Yes"), button:has-text("OK")',
    ).last();
  }

  // ── Navigation ────────────────────────────────────────────────────────

  async navigateToProjects(): Promise<void> {
    await this.goto('/projects');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async navigateToNewProject(): Promise<void> {
    await this.navigateToProjects();
    await this.click(this.newProjectLink);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
  }

  // ── Projects list verifications ───────────────────────────────────────

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Projects');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'All projects in your portfolio');
  }

  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyStatusFilterVisible(): Promise<void> {
    await this.verifyElementVisible(this.statusSelect);
  }

  async verifyPriorityFilterVisible(): Promise<void> {
    await this.verifyElementVisible(this.prioritySelect);
  }

  async verifyExportCsvButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.exportCsvButton);
  }

  async verifyNewProjectLinkVisible(): Promise<void> {
    await this.verifyElementVisible(this.newProjectLink);
  }

  async verifyArchivedLinkVisible(): Promise<void> {
    await this.verifyElementVisible(this.archivedLink);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Status', 'Start', 'Finish', 'Priority', 'Actions'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifySearchInputVisible();
    await this.verifyStatusFilterVisible();
    await this.verifyPriorityFilterVisible();
    await this.verifyExportCsvButtonVisible();
    await this.verifyNewProjectLinkVisible();
    await this.verifyArchivedLinkVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  // ── Projects list interactions ────────────────────────────────────────

  async searchProject(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async filterByStatus(value: string): Promise<void> {
    await this.selectOption(this.statusSelect, value);
    await this.page.waitForTimeout(500);
  }

  async filterByPriority(value: string): Promise<void> {
    await this.selectOption(this.prioritySelect, value);
    await this.page.waitForTimeout(500);
  }

  getProjectRowByCode(code: string): Locator {
    return this.tableRows.filter({ hasText: code }).first();
  }

  async clickProjectByCode(code: string): Promise<void> {
    const row = this.getProjectRowByCode(code);
    await this.click(row.locator('a').first());
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Create project ────────────────────────────────────────────────────

  private async selectOptionByLabel(select: Locator, text: string): Promise<void> {
    const isVisible = await select.isVisible({ timeout: 3000 }).catch(() => false);
    if (!isVisible) return;
    const options = await select.locator('option').all();
    // Exact match on the last segment after " - " (e.g. "4 - High" → "High")
    for (const option of options) {
      const raw = (await option.textContent() ?? '').trim();
      const label = raw.includes(' - ') ? raw.split(' - ').slice(1).join(' - ').trim() : raw;
      if (label.toLowerCase() === text.toLowerCase()) {
        const value = await option.getAttribute('value');
        if (value !== null) { await select.selectOption({ value }); return; }
      }
    }
    // Fallback: full text or partial include
    for (const option of options) {
      const raw = (await option.textContent() ?? '').trim();
      if (raw.toLowerCase() === text.toLowerCase() || raw.toLowerCase().includes(text.toLowerCase())) {
        const value = await option.getAttribute('value');
        if (value !== null) { await select.selectOption({ value }); return; }
      }
    }
  }

  private async selectComboboxOption(trigger: Locator, searchText: string): Promise<void> {
    if (!searchText) return;
    const isVisible = await trigger.isVisible({ timeout: 3000 }).catch(() => false);
    if (!isVisible) return;
    // Click the trigger button to open the dropdown
    await trigger.click();
    await this.page.waitForTimeout(600);
    // If a search input appeared inside the dropdown, type to filter
    const dropdownSearch = this.page.locator(
      '[role="dialog"] input[type="text"], [role="listbox"] ~ input, ul input',
    ).first();
    const searchInputVisible = await dropdownSearch.isVisible({ timeout: 1000 }).catch(() => false);
    if (searchInputVisible) {
      await dropdownSearch.fill(searchText);
      await this.page.waitForTimeout(500);
    }
    // Click the first option whose text contains the search text
    const option = this.page.locator('[role="option"], li[role="option"], ul li').filter({ hasText: searchText }).first();
    const optionVisible = await option.isVisible({ timeout: 5000 }).catch(() => false);
    if (optionVisible) await option.click();
  }

  async fillNewProjectForm(data: {
    code: string;
    name: string;
    description?: string;
    startDate?: string;
    finishDate?: string;
    epsNode?: string;
    obsNode?: string;
    priority?: string;
    calendar?: string;
    status?: string;
  }): Promise<void> {
    await this.fill(this.newProjectCodeInput, data.code);
    await this.fill(this.newProjectNameInput, data.name);
    if (data.description) await this.fill(this.newProjectDescriptionInput, data.description);
    if (data.epsNode)     await this.selectComboboxOption(this.newProjectEpsNodeInput, data.epsNode);
    if (data.obsNode)     await this.selectComboboxOption(this.newProjectObsNodeInput, data.obsNode);
    if (data.priority)    await this.selectOptionByLabel(this.newProjectPrioritySelect, data.priority);
    // calendar: 'first' → pick the first real option; any other string → match by label
    if (data.calendar) {
      if (data.calendar === 'first') {
        const options = await this.newProjectCalendarSelect.locator('option').all();
        for (const opt of options) {
          const val = await opt.getAttribute('value');
          const txt = (await opt.textContent() ?? '').trim();
          if (val && val.trim() !== '' && !txt.toLowerCase().includes('none')) {
            await this.newProjectCalendarSelect.selectOption({ value: val });
            break;
          }
        }
      } else {
        await this.selectOptionByLabel(this.newProjectCalendarSelect, data.calendar);
      }
    }
    if (data.startDate)  await this.fill(this.newProjectStartDateInput, data.startDate);
    if (data.finishDate) await this.fill(this.newProjectFinishDateInput, data.finishDate);
    if (data.status)     await this.selectOptionByLabel(this.newProjectStatusSelect, data.status);
  }

  async submitNewProjectForm(): Promise<void> {
    // Wait for form state to settle before submitting
    await this.page.waitForTimeout(1000);
    await this.click(this.newProjectSubmitButton);
    await this.page.waitForTimeout(2000);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.page.waitForTimeout(1000);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.waitForTimeout(1000);
  }

  async createProject(data: {
    code: string;
    name: string;
    description?: string;
    startDate?: string;
    finishDate?: string;
    epsNode?: string;
    obsNode?: string;
    priority?: string;
    calendar?: string;
    status?: string;
  }): Promise<void> {
    await this.navigateToNewProject();
    await this.fillNewProjectForm(data);
    await this.submitNewProjectForm();
  }

  // ── Delete project ────────────────────────────────────────────────────

  getDeleteButtonForCode(code: string): Locator {
    return this.getProjectRowByCode(code).locator(
      'button[aria-label*="delete" i], button[title*="delete" i], button:has-text("Delete"), [data-action="delete"]',
    ).first();
  }

  async deleteProjectByCode(code: string): Promise<void> {
    await this.navigateToProjects();
    await this.searchProject(code);
    await this.page.waitForTimeout(500);
    await this.click(this.getDeleteButtonForCode(code));
    await this.page.waitForTimeout(500);
    // confirm the delete dialog if it appears
    const confirmVisible = await this.confirmDeleteButton.isVisible({ timeout: 3000 }).catch(() => false);
    if (confirmVisible) {
      await this.click(this.confirmDeleteButton);
      await this.page.waitForLoadState('networkidle', { timeout: 15000 });
    }
  }
}
