import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class DashboardsPage extends BasePage {
  // ══════════════════════════════════════════════════════════════════════════
  // LANDING PAGE  /dashboards
  // ══════════════════════════════════════════════════════════════════════════

  // ── Page header ────────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbHome: Locator;
  readonly breadcrumbDashboards: Locator;

  // ── Dashboard cards (landing) ──────────────────────────────────────────────
  readonly executiveDashboardCard: Locator;
  readonly programmeDashboardCard: Locator;
  readonly portfolioDashboardCard: Locator;
  readonly financialDashboardCard: Locator;

  // ── Back link (present on every sub-dashboard) ─────────────────────────────
  readonly backToDashboardsLink: Locator;

  // ══════════════════════════════════════════════════════════════════════════
  // EXECUTIVE DASHBOARD  /dashboards/executive
  // ══════════════════════════════════════════════════════════════════════════

  // ── Header ─────────────────────────────────────────────────────────────────
  readonly executiveHeading: Locator;

  // ── Summary KPI cards ──────────────────────────────────────────────────────
  readonly execStatProjects: Locator;
  readonly execStatActive: Locator;
  readonly execStatPortfolioBudget: Locator;
  readonly execStatCriticalRisks: Locator;

  // ── Project portfolio list ─────────────────────────────────────────────────
  readonly projectPortfolioHeading: Locator;
  readonly projectPortfolioList: Locator;
  readonly projectPortfolioItems: Locator;

  // ── Per-project KPI panel (visible after selecting a project) ─────────────
  readonly projectKpiPanel: Locator;
  readonly projectKpiHeading: Locator;
  readonly projectKpiEmptyState: Locator;

  // ── Top 5 risks ────────────────────────────────────────────────────────────
  readonly top5RisksHeading: Locator;
  readonly top5RisksEmptyState: Locator;

  // ══════════════════════════════════════════════════════════════════════════
  // PROGRAMME DASHBOARD  /dashboards/programme
  // ══════════════════════════════════════════════════════════════════════════

  // ── Header ─────────────────────────────────────────────────────────────────
  readonly programmeHeading: Locator;

  // ── Summary KPI cards ──────────────────────────────────────────────────────
  readonly progStatActiveProgrammes: Locator;
  readonly progStatAvgSpi: Locator;
  readonly progStatAvgCpi: Locator;
  readonly progStatMilestonesMet: Locator;

  // ── EVM by project ─────────────────────────────────────────────────────────
  readonly evmByProjectHeading: Locator;
  readonly evmProjectCards: Locator;

  // ── Milestone tracker ──────────────────────────────────────────────────────
  readonly milestoneTrackerHeading: Locator;
  readonly milestoneList: Locator;
  readonly milestoneItems: Locator;

  // ── Contractor performance ─────────────────────────────────────────────────
  readonly contractorPerformanceHeading: Locator;
  readonly contractorEmptyState: Locator;

  // ══════════════════════════════════════════════════════════════════════════
  // PORTFOLIO DASHBOARD  /dashboards/portfolio
  // ══════════════════════════════════════════════════════════════════════════

  // ── Header ─────────────────────────────────────────────────────────────────
  readonly portfolioHeading: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly portfolioDateFilterButton: Locator;
  readonly portfolioRefreshButton: Locator;
  readonly portfolioExportButton: Locator;

  // ── Section navigation ─────────────────────────────────────────────────────
  readonly portfolioSectionNav: Locator;
  readonly portfolioNavOverview: Locator;
  readonly portfolioNavSchedule: Locator;
  readonly portfolioNavCost: Locator;
  readonly portfolioNavCashFlow: Locator;
  readonly portfolioNavFunding: Locator;
  readonly portfolioNavRisks: Locator;
  readonly portfolioNavVendors: Locator;
  readonly portfolioNavCompliance: Locator;

  // ── Portfolio value hero card ───────────────────────────────────────────────
  readonly portfolioValueCard: Locator;
  readonly portfolioValueSpent: Locator;
  readonly portfolioValueCommitted: Locator;
  readonly portfolioValueRemaining: Locator;

  // ── KPI cards ──────────────────────────────────────────────────────────────
  readonly portKpiSpent: Locator;
  readonly portKpiCommitted: Locator;
  readonly portKpiAtRiskActive: Locator;
  readonly portKpiCriticalRisks: Locator;

  // ── Project lifecycle distribution ────────────────────────────────────────
  readonly projectLifecycleSection: Locator;

  // ── Status & Health ────────────────────────────────────────────────────────
  readonly statusHealthHeading: Locator;
  readonly projectStatusMixHeading: Locator;
  readonly ragBandingHeading: Locator;
  readonly compositeHealthLabel: Locator;

  // ── Top Delayed Projects ────────────────────────────────────────────────────
  readonly topDelayedProjectsHeading: Locator;

  // ── Cost Overruns ──────────────────────────────────────────────────────────
  readonly costOverrunsHeading: Locator;

  // ── EVM Performance chart ──────────────────────────────────────────────────
  readonly evmPerformanceHeading: Locator;
  readonly evmChartLegend: Locator;
  readonly evmSummaryPortfolioSigmaPV: Locator;
  readonly evmSummaryPortfolioSigmaEV: Locator;
  readonly evmSummaryWeightedCPI: Locator;
  readonly evmSummaryWeightedSPI: Locator;

  // ── Cash Flow Outlook ──────────────────────────────────────────────────────
  readonly cashFlowHeading: Locator;

  // ── Funding Utilization ────────────────────────────────────────────────────
  readonly fundingUtilizationHeading: Locator;
  readonly fundingChartLegend: Locator;

  // ── Risk Heatmap ───────────────────────────────────────────────────────────
  readonly riskHeatmapHeading: Locator;
  readonly riskHeatmapTable: Locator;
  readonly riskTop5Exposure: Locator;

  // ── Contractor Performance ─────────────────────────────────────────────────
  readonly portContractorPerformanceHeading: Locator;

  // ── Compliance Status ──────────────────────────────────────────────────────
  readonly complianceStatusHeading: Locator;
  readonly complianceTable: Locator;
  readonly complianceTableHeaders: Locator;
  readonly complianceTableRows: Locator;

  // ── Schedule Health ────────────────────────────────────────────────────────
  readonly scheduleHealthHeading: Locator;

  // ══════════════════════════════════════════════════════════════════════════
  // FINANCIAL DASHBOARD  /dashboards/financial
  // ══════════════════════════════════════════════════════════════════════════

  // ── Header ─────────────────────────────────────────────────────────────────
  readonly financialHeading: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly financialProjectSelector: Locator;
  readonly financialRefreshButton: Locator;
  readonly financialExportButton: Locator;

  // ── Section navigation ─────────────────────────────────────────────────────
  readonly financialSectionNav: Locator;
  readonly financialNavOverview: Locator;
  readonly financialNavSCurve: Locator;
  readonly financialNavInvoices: Locator;
  readonly financialNavBreakdown: Locator;
  readonly financialNavVariance: Locator;

  // ── KPI cards ──────────────────────────────────────────────────────────────
  readonly finKpiContractValue: Locator;
  readonly finKpiApprovedBOQ: Locator;
  readonly finKpiExpenditureToDate: Locator;
  readonly finKpiBillingRaised: Locator;
  readonly finKpiPendingRecovery: Locator;

  // ── Cost S-Curve ──────────────────────────────────────────────────────────
  readonly costSCurveHeading: Locator;
  readonly costSCurveEmptyState: Locator;

  // ── Invoice summary ────────────────────────────────────────────────────────
  readonly invoiceSummaryHeading: Locator;
  readonly invoiceViewAllLink: Locator;
  readonly invoiceEmptyState: Locator;

  // ── Budget breakdown ───────────────────────────────────────────────────────
  readonly budgetBreakdownHeading: Locator;

  // ── Cost variance ─────────────────────────────────────────────────────────
  readonly costVarianceHeading: Locator;

  // ── EVM snapshot footer ────────────────────────────────────────────────────
  readonly evmSnapshotFooter: Locator;

  constructor(page: Page) {
    super(page);

    // ── Landing page ──────────────────────────────────────────────────────────
    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'Dashboards' });
    this.pageSubtitle = page.locator('h1 + p').first();

    this.breadcrumbHome       = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Home' });
    this.breadcrumbDashboards = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Dashboards' });

    this.executiveDashboardCard  = page.getByRole('link', { name: /Executive dashboard/i });
    this.programmeDashboardCard  = page.getByRole('link', { name: /Programme dashboard/i });
    this.portfolioDashboardCard  = page.getByRole('link', { name: /Portfolio dashboard/i });
    this.financialDashboardCard  = page.getByRole('link', { name: /Financial dashboard/i });

    this.backToDashboardsLink = page.getByRole('link', { name: 'Back to dashboards' });

    // ── Executive dashboard ───────────────────────────────────────────────────
    this.executiveHeading = page.getByRole('heading', { level: 1, name: 'Executive dashboard' });

    this.execStatProjects        = page.locator('*').filter({ hasText: /^Projects$/ }).first();
    this.execStatActive          = page.locator('*').filter({ hasText: /^Active$/ }).first();
    this.execStatPortfolioBudget = page.locator('*').filter({ hasText: /^Portfolio budget$/ }).first();
    this.execStatCriticalRisks   = page.locator('*').filter({ hasText: /^Critical risks$/ }).first();

    this.projectPortfolioHeading = page.getByRole('heading', { level: 2, name: 'Project portfolio' });
    this.projectPortfolioList    = page.getByRole('list').first();
    this.projectPortfolioItems   = page.getByRole('listitem').filter({ has: page.getByRole('button') });

    this.projectKpiPanel      = page.locator('*').filter({ hasText: /^Project KPIs$/ }).first();
    this.projectKpiHeading    = page.getByRole('heading', { level: 2, name: /Snapshots ·/ });
    this.projectKpiEmptyState = page.locator('*').filter({ hasText: 'No KPIs available for this project' }).first();

    this.top5RisksHeading    = page.getByRole('heading', { level: 2, name: 'Top 5 risks' });
    this.top5RisksEmptyState = page.locator('*').filter({ hasText: 'No risks logged' }).first();

    // ── Programme dashboard ────────────────────────────────────────────────────
    this.programmeHeading = page.getByRole('heading', { level: 1, name: 'Programme dashboard' });

    this.progStatActiveProgrammes = page.locator('*').filter({ hasText: /^Active programmes$/ }).first();
    this.progStatAvgSpi           = page.locator('*').filter({ hasText: /^Avg SPI$/ }).first();
    this.progStatAvgCpi           = page.locator('*').filter({ hasText: /^Avg CPI$/ }).first();
    this.progStatMilestonesMet    = page.locator('*').filter({ hasText: /^Milestones met$/ }).first();

    this.evmByProjectHeading = page.getByRole('heading', { level: 2, name: 'EVM by project' });
    this.evmProjectCards     = page.getByRole('button').filter({ has: page.locator('*').filter({ hasText: /SPI/ }) });

    this.milestoneTrackerHeading = page.getByRole('heading', { level: 2, name: 'Milestone tracker' });
    this.milestoneList           = page.getByRole('list').filter({ has: page.getByRole('listitem') });
    this.milestoneItems          = page.getByRole('listitem').filter({ has: page.getByRole('heading', { level: 3 }) });

    this.contractorPerformanceHeading = page.getByRole('heading', { level: 2, name: 'Contractor performance' });
    this.contractorEmptyState         = page.locator('*').filter({ hasText: 'No EPC contractors registered' }).first();

    // ── Portfolio dashboard ────────────────────────────────────────────────────
    this.portfolioHeading = page.getByRole('heading', { level: 1, name: 'Portfolio dashboard' });

    this.portfolioDateFilterButton = page.getByRole('button', { name: /Last \d+ days/i });
    this.portfolioRefreshButton    = page.getByRole('button', { name: 'Refresh' });
    this.portfolioExportButton     = page.getByRole('button', { name: 'Export' });

    this.portfolioSectionNav    = page.getByRole('navigation', { name: 'Page sections' });
    this.portfolioNavOverview   = this.portfolioSectionNav.getByRole('button', { name: 'Overview' });
    this.portfolioNavSchedule   = this.portfolioSectionNav.getByRole('button', { name: 'Schedule' });
    this.portfolioNavCost       = this.portfolioSectionNav.getByRole('button', { name: 'Cost' });
    this.portfolioNavCashFlow   = this.portfolioSectionNav.getByRole('button', { name: 'Cash Flow' });
    this.portfolioNavFunding    = this.portfolioSectionNav.getByRole('button', { name: 'Funding' });
    this.portfolioNavRisks      = this.portfolioSectionNav.getByRole('button', { name: 'Risks' });
    this.portfolioNavVendors    = this.portfolioSectionNav.getByRole('button', { name: 'Vendors' });
    this.portfolioNavCompliance = this.portfolioSectionNav.getByRole('button', { name: 'Compliance' });

    this.portfolioValueCard      = page.locator('*').filter({ hasText: /^Portfolio value$/ }).first();
    this.portfolioValueSpent     = page.locator('*').filter({ hasText: /^Spent ₹/ }).first();
    this.portfolioValueCommitted = page.locator('*').filter({ hasText: /^Committed ₹/ }).first();
    this.portfolioValueRemaining = page.locator('*').filter({ hasText: /^Remaining ₹/ }).first();

    this.portKpiSpent        = page.locator('*').filter({ hasText: /^Spent$/ }).nth(0);
    this.portKpiCommitted    = page.locator('*').filter({ hasText: /^Committed$/ }).nth(0);
    this.portKpiAtRiskActive = page.locator('*').filter({ hasText: /^At-risk active$/ }).first();
    this.portKpiCriticalRisks = page.locator('*').filter({ hasText: /^Critical risks$/ }).first();

    this.projectLifecycleSection = page.locator('*').filter({ hasText: /^Project lifecycle$/ }).first();

    this.statusHealthHeading   = page.getByRole('heading', { level: 2, name: 'Status & Health' });
    this.projectStatusMixHeading = page.getByRole('heading', { level: 3, name: 'Project status mix' });
    this.ragBandingHeading     = page.getByRole('heading', { level: 3, name: 'RAG banding' });
    this.compositeHealthLabel  = page.locator('*').filter({ hasText: /Composite health/ }).first();

    this.topDelayedProjectsHeading = page.getByRole('heading', { level: 2, name: 'Top Delayed Projects' });
    this.costOverrunsHeading       = page.getByRole('heading', { level: 2, name: 'Cost Overruns' });

    this.evmPerformanceHeading  = page.getByRole('heading', { level: 2, name: 'EVM Performance' });
    this.evmChartLegend         = page.getByRole('list').filter({ has: page.locator('img[alt*="legend"]') });
    this.evmSummaryPortfolioSigmaPV = page.locator('*').filter({ hasText: /Portfolio Σ PV/ }).first();
    this.evmSummaryPortfolioSigmaEV = page.locator('*').filter({ hasText: /Portfolio Σ EV/ }).first();
    this.evmSummaryWeightedCPI      = page.locator('*').filter({ hasText: /Weighted CPI/ }).first();
    this.evmSummaryWeightedSPI      = page.locator('*').filter({ hasText: /Weighted SPI/ }).first();

    this.cashFlowHeading         = page.getByRole('heading', { level: 2, name: 'Cash Flow Outlook' });
    this.fundingUtilizationHeading = page.getByRole('heading', { level: 2, name: 'Funding Utilization' });
    this.fundingChartLegend      = page.getByRole('list').filter({ has: page.locator('img[alt*="Released legend"]') });

    this.riskHeatmapHeading = page.getByRole('heading', { level: 2, name: 'Risk Heatmap' });
    this.riskHeatmapTable   = page.locator('*').filter({ hasText: /5×5 heatmap/ }).locator('table').first();
    this.riskTop5Exposure   = page.locator('*').filter({ hasText: 'Top 5 exposure' }).first();

    this.portContractorPerformanceHeading = page.getByRole('heading', { level: 2, name: 'Contractor Performance' });

    this.complianceStatusHeading = page.getByRole('heading', { level: 2, name: 'Compliance Status' });
    this.complianceTable         = page.locator('table').filter({ has: page.getByRole('columnheader', { name: 'PFMS' }) });
    this.complianceTableHeaders  = this.complianceTable.locator('thead th');
    this.complianceTableRows     = this.complianceTable.locator('tbody tr');

    this.scheduleHealthHeading = page.getByRole('heading', { level: 2, name: 'Schedule Health' });

    // ── Financial dashboard ────────────────────────────────────────────────────
    this.financialHeading = page.getByRole('heading', { level: 1, name: 'Financial Dashboard' });

    this.financialProjectSelector = page.getByRole('button', { name: /·/ }).first();
    this.financialRefreshButton   = page.getByRole('button', { name: 'Refresh' });
    this.financialExportButton    = page.getByRole('button', { name: 'Export' });

    this.financialSectionNav   = page.getByRole('navigation', { name: 'Page sections' });
    this.financialNavOverview  = this.financialSectionNav.getByRole('button', { name: 'Overview' });
    this.financialNavSCurve    = this.financialSectionNav.getByRole('button', { name: 'S-Curve' });
    this.financialNavInvoices  = this.financialSectionNav.getByRole('button', { name: 'Invoices' });
    this.financialNavBreakdown = this.financialSectionNav.getByRole('button', { name: 'Breakdown' });
    this.financialNavVariance  = this.financialSectionNav.getByRole('button', { name: 'Variance' });

    this.finKpiContractValue      = page.locator('*').filter({ hasText: /^Contract Value$/ }).first();
    this.finKpiApprovedBOQ        = page.locator('*').filter({ hasText: /^Approved BOQ$/ }).first();
    this.finKpiExpenditureToDate  = page.locator('*').filter({ hasText: /^Expenditure to Date$/ }).first();
    this.finKpiBillingRaised      = page.locator('*').filter({ hasText: /^Billing Raised$/ }).first();
    this.finKpiPendingRecovery    = page.locator('*').filter({ hasText: /^Pending Recovery$/ }).first();

    this.costSCurveHeading    = page.getByRole('heading', { level: 2, name: 'Cost S-Curve' });
    this.costSCurveEmptyState = page.locator('*').filter({ hasText: 'No cash-flow data for this project yet.' }).first();

    this.invoiceSummaryHeading = page.getByRole('heading', { level: 2, name: 'Invoice summary' });
    this.invoiceViewAllLink    = page.getByRole('link', { name: 'View all' });
    this.invoiceEmptyState     = page.locator('*').filter({ hasText: 'No invoices for this project yet.' }).first();

    this.budgetBreakdownHeading = page.getByRole('heading', { level: 2, name: 'Budget breakdown by category' });
    this.costVarianceHeading    = page.getByRole('heading', { level: 2, name: 'Cost variance' });

    this.evmSnapshotFooter = page.locator('*').filter({ hasText: /EVM snapshot:/ }).first();
  }

  // ══════════════════════════════════════════════════════════════════════════
  // NAVIGATION
  // ══════════════════════════════════════════════════════════════════════════

  async navigateToDashboards(): Promise<void> {
    await this.goto('/dashboards');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.pageHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToExecutiveDashboard(): Promise<void> {
    await this.goto('/dashboards/executive');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.executiveHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToProgrammeDashboard(): Promise<void> {
    await this.goto('/dashboards/programme');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.programmeHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToPortfolioDashboard(): Promise<void> {
    await this.goto('/dashboards/portfolio');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.portfolioHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToFinancialDashboard(): Promise<void> {
    await this.goto('/dashboards/financial');
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.financialHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async clickBackToDashboards(): Promise<void> {
    await this.click(this.backToDashboardsLink);
    await this.pageHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ══════════════════════════════════════════════════════════════════════════
  // LANDING PAGE VERIFICATIONS
  // ══════════════════════════════════════════════════════════════════════════

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
  }

  async verifyAllDashboardCards(): Promise<void> {
    await this.verifyElementVisible(this.executiveDashboardCard);
    await this.verifyElementVisible(this.programmeDashboardCard);
    await this.verifyElementVisible(this.portfolioDashboardCard);
    await this.verifyElementVisible(this.financialDashboardCard);
  }

  /** Alias kept for backward-compat with existing spec. */
  async verifyDashboardCardsVisible(): Promise<void> {
    await this.verifyAllDashboardCards();
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyAllDashboardCards();
  }

  // ══════════════════════════════════════════════════════════════════════════
  // EXECUTIVE DASHBOARD
  // ══════════════════════════════════════════════════════════════════════════

  async verifyExecutiveKpiCards(): Promise<void> {
    await this.verifyElementVisible(this.execStatProjects);
    await this.verifyElementVisible(this.execStatActive);
    await this.verifyElementVisible(this.execStatPortfolioBudget);
    await this.verifyElementVisible(this.execStatCriticalRisks);
  }

  async verifyExecutivePageElements(): Promise<void> {
    await this.verifyElementVisible(this.executiveHeading);
    await this.verifyExecutiveKpiCards();
    await this.verifyElementVisible(this.projectPortfolioHeading);
    await this.verifyElementVisible(this.top5RisksHeading);
  }

  async clickProjectInPortfolio(projectName: string): Promise<void> {
    await this.page.getByRole('button', { name: new RegExp(projectName, 'i') }).first().click();
    await this.projectKpiHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async getProjectPortfolioCount(): Promise<number> {
    return await this.projectPortfolioItems.count();
  }

  // ══════════════════════════════════════════════════════════════════════════
  // PROGRAMME DASHBOARD
  // ══════════════════════════════════════════════════════════════════════════

  async verifyProgrammeKpiCards(): Promise<void> {
    await this.verifyElementVisible(this.progStatActiveProgrammes);
    await this.verifyElementVisible(this.progStatAvgSpi);
    await this.verifyElementVisible(this.progStatAvgCpi);
    await this.verifyElementVisible(this.progStatMilestonesMet);
  }

  async verifyProgrammePageElements(): Promise<void> {
    await this.verifyElementVisible(this.programmeHeading);
    await this.verifyProgrammeKpiCards();
    await this.verifyElementVisible(this.evmByProjectHeading);
    await this.verifyElementVisible(this.milestoneTrackerHeading);
    await this.verifyElementVisible(this.contractorPerformanceHeading);
  }

  async clickEvmProjectCard(projectName: string): Promise<void> {
    await this.page.getByRole('button', { name: new RegExp(projectName + '.*SPI', 'i') }).click();
  }

  async getEvmProjectCardCount(): Promise<number> {
    return await this.evmProjectCards.count();
  }

  async getMilestoneCount(): Promise<number> {
    return await this.milestoneItems.count();
  }

  // ══════════════════════════════════════════════════════════════════════════
  // PORTFOLIO DASHBOARD
  // ══════════════════════════════════════════════════════════════════════════

  async verifyPortfolioKpiCards(): Promise<void> {
    await this.verifyElementVisible(this.portfolioValueCard);
    await this.verifyElementVisible(this.portKpiSpent);
    await this.verifyElementVisible(this.portKpiCommitted);
    await this.verifyElementVisible(this.portKpiAtRiskActive);
    await this.verifyElementVisible(this.portKpiCriticalRisks);
  }

  async verifyPortfolioSectionNav(): Promise<void> {
    await this.verifyElementVisible(this.portfolioNavOverview);
    await this.verifyElementVisible(this.portfolioNavSchedule);
    await this.verifyElementVisible(this.portfolioNavCost);
    await this.verifyElementVisible(this.portfolioNavCashFlow);
    await this.verifyElementVisible(this.portfolioNavFunding);
    await this.verifyElementVisible(this.portfolioNavRisks);
    await this.verifyElementVisible(this.portfolioNavVendors);
    await this.verifyElementVisible(this.portfolioNavCompliance);
  }

  async verifyPortfolioPageElements(): Promise<void> {
    await this.verifyElementVisible(this.portfolioHeading);
    await this.verifyElementVisible(this.portfolioDateFilterButton);
    await this.verifyElementVisible(this.portfolioRefreshButton);
    await this.verifyElementVisible(this.portfolioExportButton);
    await this.verifyPortfolioSectionNav();
    await this.verifyPortfolioKpiCards();
    await this.verifyElementVisible(this.statusHealthHeading);
    await this.verifyElementVisible(this.evmPerformanceHeading);
    await this.verifyElementVisible(this.riskHeatmapHeading);
    await this.verifyElementVisible(this.complianceStatusHeading);
  }

  async clickPortfolioNavSection(section: 'Overview' | 'Schedule' | 'Cost' | 'Cash Flow' | 'Funding' | 'Risks' | 'Vendors' | 'Compliance'): Promise<void> {
    await this.portfolioSectionNav.getByRole('button', { name: section }).click();
  }

  async verifyEVMSummaryMetrics(): Promise<void> {
    await this.verifyElementVisible(this.evmSummaryPortfolioSigmaPV);
    await this.verifyElementVisible(this.evmSummaryPortfolioSigmaEV);
    await this.verifyElementVisible(this.evmSummaryWeightedCPI);
    await this.verifyElementVisible(this.evmSummaryWeightedSPI);
  }

  async verifyComplianceTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.complianceTable.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  async getComplianceRowCount(): Promise<number> {
    return await this.complianceTableRows.count();
  }

  async verifyRiskHeatmapVisible(): Promise<void> {
    await this.verifyElementVisible(this.riskHeatmapHeading);
    await this.verifyElementVisible(this.riskHeatmapTable);
    await this.verifyElementVisible(this.riskTop5Exposure);
  }

  // ══════════════════════════════════════════════════════════════════════════
  // FINANCIAL DASHBOARD
  // ══════════════════════════════════════════════════════════════════════════

  async verifyFinancialKpiCards(): Promise<void> {
    await this.verifyElementVisible(this.finKpiContractValue);
    await this.verifyElementVisible(this.finKpiApprovedBOQ);
    await this.verifyElementVisible(this.finKpiExpenditureToDate);
    await this.verifyElementVisible(this.finKpiBillingRaised);
    await this.verifyElementVisible(this.finKpiPendingRecovery);
  }

  async verifyFinancialSectionNav(): Promise<void> {
    await this.verifyElementVisible(this.financialNavOverview);
    await this.verifyElementVisible(this.financialNavSCurve);
    await this.verifyElementVisible(this.financialNavInvoices);
    await this.verifyElementVisible(this.financialNavBreakdown);
    await this.verifyElementVisible(this.financialNavVariance);
  }

  async verifyFinancialPageElements(): Promise<void> {
    await this.verifyElementVisible(this.financialHeading);
    await this.verifyElementVisible(this.financialProjectSelector);
    await this.verifyElementVisible(this.financialRefreshButton);
    await this.verifyElementVisible(this.financialExportButton);
    await this.verifyFinancialSectionNav();
    await this.verifyFinancialKpiCards();
    await this.verifyElementVisible(this.costSCurveHeading);
    await this.verifyElementVisible(this.invoiceSummaryHeading);
    await this.verifyElementVisible(this.budgetBreakdownHeading);
    await this.verifyElementVisible(this.costVarianceHeading);
    await this.verifyElementVisible(this.evmSnapshotFooter);
  }

  async clickFinancialNavSection(section: 'Overview' | 'S-Curve' | 'Invoices' | 'Breakdown' | 'Variance'): Promise<void> {
    await this.financialSectionNav.getByRole('button', { name: section }).click();
  }

  async clickViewAllInvoices(): Promise<void> {
    await this.click(this.invoiceViewAllLink);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }

  async verifyEvmSnapshotMetrics(): Promise<void> {
    await this.verifyElementVisible(this.evmSnapshotFooter);
    await expect(this.evmSnapshotFooter).toContainText(/CPI/);
    await expect(this.evmSnapshotFooter).toContainText(/SPI/);
    await expect(this.evmSnapshotFooter).toContainText(/EAC/);
    await expect(this.evmSnapshotFooter).toContainText(/VAC/);
  }
}
