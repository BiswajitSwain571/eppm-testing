import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectGeneralExpensesPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbGeneralExpenses: Locator;

  // ── Tab navigation (sub-nav label — not a button on this page)
  readonly generalExpensesTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── Page heading
  readonly generalExpensesHeading: Locator;

  // ── Plan Items section
  readonly planItemsHeading: Locator;
  readonly planItemsTable: Locator;
  readonly planTotalDisplay: Locator;

  // ── Monthly Actuals section
  readonly monthlyActualsHeading: Locator;
  readonly monthInput: Locator;
  readonly actualsTable: Locator;
  readonly actualsTotalDisplay: Locator;

  constructor(page: Page) {
    super(page);

    // Header — h1 on this page is "General Expenses", not the project name
    this.projectName          = page.locator('h1').first();
    this.projectCode          = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs (top app-bar navigation)
    this.breadcrumbProjects         = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbGeneralExpenses  = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('General Expenses');

    // Sub-nav current-page label (generic text, not a button)
    this.generalExpensesTab = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('General Expenses');

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Section G — General Expenses/ }).first();

    // Page heading
    this.generalExpensesHeading = page.getByRole('heading', { name: 'General Expenses', level: 1 });

    // Plan Items section
    this.planItemsHeading  = page.getByRole('heading', { name: /Plan items/ });
    this.planItemsTable    = this.planItemsHeading.locator('xpath=../..').getByRole('table');
    this.planTotalDisplay  = page.locator('div, span').filter({ hasText: /Plan total/ }).first();

    // Monthly Actuals section
    this.monthlyActualsHeading = page.getByRole('heading', { name: 'Monthly actuals' });
    this.monthInput            = page.locator('input[type="month"]');
    this.actualsTable          = this.monthlyActualsHeading.locator('xpath=../..').getByRole('table');
    this.actualsTotalDisplay   = page.locator('div, span').filter({ hasText: /^Total:/ }).first();
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/general-expenses`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Plan Items row accessors (0-based index)

  getPlanItemRow(rowIndex: number): Locator {
    return this.planItemsTable.locator('tbody tr').nth(rowIndex);
  }

  getPlanItemDescriptionCell(rowIndex: number): Locator {
    return this.getPlanItemRow(rowIndex).locator('td').nth(1);
  }

  getPlanItemUnitCell(rowIndex: number): Locator {
    return this.getPlanItemRow(rowIndex).locator('td').nth(2);
  }

  getPlanItemRateInput(rowIndex: number): Locator {
    return this.getPlanItemRow(rowIndex).locator('input[type="number"]').nth(0);
  }

  getPlanItemPlanQtyInput(rowIndex: number): Locator {
    return this.getPlanItemRow(rowIndex).locator('input[type="number"]').nth(1);
  }

  getPlanItemPlanAmountInput(rowIndex: number): Locator {
    return this.getPlanItemRow(rowIndex).locator('input[type="number"]').nth(2);
  }

  getPlanItemFormulaCell(rowIndex: number): Locator {
    return this.getPlanItemRow(rowIndex).locator('td').last();
  }

  // ── Monthly Actuals row accessors (0-based index)

  getActualsRow(rowIndex: number): Locator {
    return this.actualsTable.locator('tbody tr').nth(rowIndex);
  }

  getActualsDescriptionCell(rowIndex: number): Locator {
    return this.getActualsRow(rowIndex).locator('td').nth(1);
  }

  getActualsPlanAmountCell(rowIndex: number): Locator {
    return this.getActualsRow(rowIndex).locator('td').nth(2);
  }

  getActualsAchievedQtyInput(rowIndex: number): Locator {
    return this.getActualsRow(rowIndex).locator('input[type="number"]').nth(0);
  }

  getActualsAchievedAmountInput(rowIndex: number): Locator {
    return this.getActualsRow(rowIndex).locator('input[type="number"]').nth(1);
  }

  getActualsNotesInput(rowIndex: number): Locator {
    return this.getActualsRow(rowIndex).getByRole('textbox');
  }

  // ── Actions

  async setMonth(monthValue: string): Promise<void> {
    await this.monthInput.fill(monthValue);
    await this.monthInput.press('Enter');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async fillPlanItemRate(rowIndex: number, rate: number): Promise<void> {
    const input = this.getPlanItemRateInput(rowIndex);
    await input.clear();
    await input.fill(String(rate));
    await input.press('Tab');
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async fillPlanItemPlanQty(rowIndex: number, qty: number): Promise<void> {
    const input = this.getPlanItemPlanQtyInput(rowIndex);
    await input.clear();
    await input.fill(String(qty));
    await input.press('Tab');
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async fillActualsAchievedQty(rowIndex: number, qty: number): Promise<void> {
    const input = this.getActualsAchievedQtyInput(rowIndex);
    await input.clear();
    await input.fill(String(qty));
    await input.press('Tab');
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async fillActualsAchievedAmount(rowIndex: number, amount: number): Promise<void> {
    const input = this.getActualsAchievedAmountInput(rowIndex);
    await input.clear();
    await input.fill(String(amount));
    await input.press('Tab');
    await this.page.waitForLoadState('networkidle', { timeout: 10000 });
  }

  async fillActualsNotes(rowIndex: number, notes: string): Promise<void> {
    const input = this.getActualsNotesInput(rowIndex);
    await input.clear();
    await this.fill(input, notes);
    await input.press('Tab');
  }

  // ── Queries

  async getPlanItemCount(): Promise<number> {
    return await this.planItemsTable.locator('tbody tr').count();
  }

  async getActualsItemCount(): Promise<number> {
    return await this.actualsTable.locator('tbody tr').count();
  }

  async getPlanItemDescriptionText(rowIndex: number): Promise<string> {
    return (await this.getPlanItemDescriptionCell(rowIndex).textContent()) ?? '';
  }

  async getActualsDescriptionText(rowIndex: number): Promise<string> {
    return (await this.getActualsDescriptionCell(rowIndex).textContent()) ?? '';
  }

  // ── Verifications

  async verifyGeneralExpensesTabActive(): Promise<void> {
    await this.verifyElementVisible(this.generalExpensesTab);
  }

  async verifyGeneralExpensesPageElements(): Promise<void> {
    await this.verifyElementVisible(this.generalExpensesHeading);
    await this.verifyElementVisible(this.planItemsHeading);
    await this.verifyElementVisible(this.planItemsTable);
    await this.verifyElementVisible(this.monthlyActualsHeading);
    await this.verifyElementVisible(this.actualsTable);
    await this.verifyElementVisible(this.monthInput);
  }

  async verifyPlanItemsTableHeaders(headers: string[]): Promise<void> {
    for (const header of headers) {
      await this.verifyElementVisible(
        this.planItemsTable.getByRole('columnheader', { name: header }),
      );
    }
  }

  async verifyActualsTableHeaders(headers: string[]): Promise<void> {
    for (const header of headers) {
      await this.verifyElementVisible(
        this.actualsTable.getByRole('columnheader', { name: header }),
      );
    }
  }

  async verifyPlanItemsCount(expectedCount: number): Promise<void> {
    const count = await this.getPlanItemCount();
    if (count !== expectedCount) {
      throw new Error(`Expected ${expectedCount} plan items but found ${count}`);
    }
  }

  async verifyActualsItemsCount(expectedCount: number): Promise<void> {
    const count = await this.getActualsItemCount();
    if (count !== expectedCount) {
      throw new Error(`Expected ${expectedCount} actuals items but found ${count}`);
    }
  }
}