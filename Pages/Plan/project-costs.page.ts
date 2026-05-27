import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectCostsPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Tab navigation
  readonly costsTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── KPI cards
  readonly projectBudgetCard: Locator;
  readonly totalBudgetCard: Locator;
  readonly totalActualCard: Locator;
  readonly totalRemainingCard: Locator;
  readonly atCompletionCard: Locator;
  readonly costVarianceCard: Locator;
  readonly cpiCard: Locator;
  readonly expensesCountCard: Locator;

  // ── Cash Flow S-Curve section
  readonly sCurveHeading: Locator;
  readonly forecastMethodSelect: Locator;
  readonly sCurveEmptyState: Locator;

  // ── Aliases (backward compatibility)
  readonly aiInsightsPanel: Locator;
  readonly totalBudgetBadge: Locator;
  readonly totalActualBadge: Locator;
  readonly costVarianceBadge: Locator;
  readonly costPerformanceIndexCard: Locator;
  readonly costVarianceBreakdownCard: Locator;

  // ── Expenses section
  readonly expensesHeading: Locator;
  readonly addExpenseButton: Locator;
  readonly expensesEmptyHeading: Locator;
  readonly expensesEmptyText: Locator;

  // ── Add Expense inline form (visible after clicking "Add Expense")
  readonly expenseDescriptionInput: Locator;
  readonly expenseAmountInput: Locator;
  readonly expenseCategorySelect: Locator;
  readonly expenseDateInput: Locator;
  readonly expenseActivitySelect: Locator;
  readonly saveExpenseButton: Locator;
  readonly cancelExpenseButton: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Tab navigation
    this.costsTab = page.getByRole('button', { name: 'Costs', exact: true });

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Cost Tracking/ }).first();

    // KPI cards
    this.projectBudgetCard = page.getByRole('heading', { name: 'Project Budget (P6)', level: 3 });
    this.totalBudgetCard = page.getByRole('heading', { name: 'Total Budget (Expenses)', level: 3 });
    this.totalActualCard = page.getByRole('heading', { name: 'Total Actual', level: 3 });
    this.totalRemainingCard = page.getByRole('heading', { name: 'Total Remaining', level: 3 });
    this.atCompletionCard = page.getByRole('heading', { name: 'At Completion', level: 3 });
    this.costVarianceCard = page.getByRole('heading', { name: 'Cost Variance (CV)', level: 3 });
    this.cpiCard = page.getByRole('heading', { name: 'CPI', level: 3 });
    this.expensesCountCard = page.getByRole('heading', { name: 'Expenses', level: 3 }).first();

    // Cash Flow S-Curve section
    this.sCurveHeading = page.getByRole('heading', { name: 'Cash Flow S-Curve', level: 3 });
    this.forecastMethodSelect = page.getByRole('combobox').filter({ hasText: /Linear|CPI-Based|SPI/ });
    this.sCurveEmptyState = page.locator('p').filter({ hasText: 'No forecast data available' });

    // Expenses section
    this.expensesHeading = page.getByRole('heading', { name: 'Expenses', level: 3 }).last();
    this.addExpenseButton = page.getByRole('button', { name: 'Add Expense' });
    this.expensesEmptyHeading = page.getByRole('heading', { name: 'No Expenses', level: 3 });
    this.expensesEmptyText = page.locator('p').filter({ hasText: 'No expenses recorded yet' });

    // Add Expense form fields
    this.expenseDescriptionInput = page.getByRole('textbox', { name: 'e.g., Concrete delivery' });
    this.expenseAmountInput = page.getByRole('spinbutton');
    this.expenseCategorySelect = page.getByText('Category').locator('xpath=..').getByRole('combobox');
    this.expenseDateInput = page.getByText('Date').locator('xpath=..').getByRole('textbox');
    this.expenseActivitySelect = page.getByText('Activity (optional)').locator('xpath=..').getByRole('combobox');
    this.saveExpenseButton = page.getByRole('button', { name: 'Save Expense' });
    this.cancelExpenseButton = page.getByRole('button', { name: 'Cancel' });

    // Aliases
    this.aiInsightsPanel = page.locator('div').filter({ hasText: /Tip · Cost Tracking/ }).first();
    this.totalBudgetBadge = this.totalBudgetCard;
    this.totalActualBadge = this.totalActualCard;
    this.costVarianceBadge = this.costVarianceCard;
    this.costPerformanceIndexCard = this.cpiCard;
    this.costVarianceBreakdownCard = this.costVarianceCard;
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=costs`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Forecast method

  async selectForecastMethod(method: 'Linear' | 'CPI-Based' | 'SPI×CPI Composite'): Promise<void> {
    await this.selectOption(this.forecastMethodSelect, method);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Add Expense form actions

  async clickAddExpense(): Promise<void> {
    await this.click(this.addExpenseButton);
  }

  async fillExpenseForm(data: {
    description: string;
    amount: number;
    category?: 'Labor' | 'Material' | 'Equipment' | 'Subcontract' | 'Overhead' | 'Other';
    date?: string;
    activity?: string;
  }): Promise<void> {
    await this.fill(this.expenseDescriptionInput, data.description);
    await this.expenseAmountInput.fill(String(data.amount));
    if (data.category) {
      await this.selectOption(this.expenseCategorySelect, data.category);
    }
    if (data.date) {
      await this.expenseDateInput.fill(data.date);
    }
    if (data.activity) {
      await this.selectOption(this.expenseActivitySelect, data.activity);
    }
  }

  async saveExpense(): Promise<void> {
    await this.click(this.saveExpenseButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelExpense(): Promise<void> {
    await this.click(this.cancelExpenseButton);
  }

  async addExpense(data: {
    description: string;
    amount: number;
    category?: 'Labor' | 'Material' | 'Equipment' | 'Subcontract' | 'Overhead' | 'Other';
    date?: string;
    activity?: string;
  }): Promise<void> {
    await this.clickAddExpense();
    await this.fillExpenseForm(data);
    await this.saveExpense();
  }

  // ── Verifications

  async verifyCostsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.costsTab);
  }

  async verifyCostsElements(): Promise<void> {
    await this.verifyElementVisible(this.totalBudgetCard);
    await this.verifyElementVisible(this.totalActualCard);
    await this.verifyElementVisible(this.totalRemainingCard);
    await this.verifyElementVisible(this.costVarianceCard);
    await this.verifyElementVisible(this.cpiCard);
    await this.verifyElementVisible(this.sCurveHeading);
    await this.verifyElementVisible(this.addExpenseButton);
  }

  async verifyAddExpenseFormElements(): Promise<void> {
    await this.verifyElementVisible(this.expenseDescriptionInput);
    await this.verifyElementVisible(this.expenseAmountInput);
    await this.verifyElementVisible(this.expenseCategorySelect);
    await this.verifyElementVisible(this.expenseDateInput);
    await this.verifyElementVisible(this.expenseActivitySelect);
    await this.verifyElementVisible(this.saveExpenseButton);
    await this.verifyElementVisible(this.cancelExpenseButton);
  }

  async getKpiValue(card: Locator): Promise<string> {
    return await this.getText(card.locator('xpath=../p'));
  }
}
