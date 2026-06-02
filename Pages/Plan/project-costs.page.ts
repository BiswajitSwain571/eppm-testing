import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectCostsPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbCosts: Locator;

  // ── Tab navigation (sub-nav label — not a button on this page)
  readonly costsTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── KPI cards
  readonly bacCard: Locator;
  readonly totalBudgetCard: Locator;
  readonly totalActualCard: Locator;
  readonly totalRemainingCard: Locator;
  readonly atCompletionCard: Locator;
  readonly costVarianceCard: Locator;
  readonly cpiCard: Locator;

  // ── Cash Flow S-Curve section
  readonly sCurveHeading: Locator;
  readonly forecastMethodSelect: Locator;
  readonly sCurveLegend: Locator;

  // ── Period Cost Breakdown section
  readonly periodCostBreakdownHeading: Locator;
  readonly periodCostTable: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName          = page.locator('h1').first();
    this.projectCode          = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs
    this.breadcrumbProjects = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbCosts    = page.getByText('Costs', { exact: true });

    // Sub-nav current-page label (generic text, not a button)
    this.costsTab = page.getByText('Costs', { exact: true });

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Cost Tracking/ }).first();

    // KPI cards
    this.bacCard           = page.getByRole('heading', { name: 'Budget at Completion (BAC)', level: 3 });
    this.totalBudgetCard   = page.getByRole('heading', { name: 'Total Budget (Expenses)', level: 3 });
    this.totalActualCard   = page.getByRole('heading', { name: 'Total Actual', level: 3 });
    this.totalRemainingCard = page.getByRole('heading', { name: 'Total Remaining', level: 3 });
    this.atCompletionCard  = page.getByRole('heading', { name: 'At Completion', level: 3 });
    this.costVarianceCard  = page.getByRole('heading', { name: 'Cost Variance (CV)', level: 3 });
    this.cpiCard           = page.getByRole('heading', { name: 'CPI', level: 3 });

    // Cash Flow S-Curve section
    this.sCurveHeading       = page.getByRole('heading', { name: 'Cash Flow S-Curve', level: 3 });
    this.forecastMethodSelect = page.getByRole('combobox');
    this.sCurveLegend        = page.locator('ul').filter({ has: page.getByText('Actual') }).first();

    // Period Cost Breakdown section
    this.periodCostBreakdownHeading = page.getByRole('heading', { name: 'Period Cost Breakdown', level: 3 });
    this.periodCostTable            = page.locator('table').filter({ has: page.locator('th', { hasText: 'Period' }) });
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

  // ── Period table header verification

  async verifyPeriodTableHeaders(headers: string[]): Promise<void> {
    for (const header of headers) {
      await this.verifyElementVisible(this.periodCostTable.locator('th', { hasText: header }));
    }
  }

  // ── Verifications

  async verifyCostsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.costsTab);
  }

  async verifyCostsElements(): Promise<void> {
    await this.verifyElementVisible(this.bacCard);
    await this.verifyElementVisible(this.totalBudgetCard);
    await this.verifyElementVisible(this.totalActualCard);
    await this.verifyElementVisible(this.totalRemainingCard);
    await this.verifyElementVisible(this.atCompletionCard);
    await this.verifyElementVisible(this.costVarianceCard);
    await this.verifyElementVisible(this.cpiCard);
    await this.verifyElementVisible(this.sCurveHeading);
    await this.verifyElementVisible(this.periodCostBreakdownHeading);
  }

  async getKpiValue(card: Locator): Promise<string> {
    return await this.getText(card.locator('xpath=../p'));
  }
}