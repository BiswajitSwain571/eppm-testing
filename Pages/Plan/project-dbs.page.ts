import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectDbsPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbDbs: Locator;

  // ── Tab navigation (sub-nav label — not a button on this page)
  readonly dbsTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── Page header & date/period controls
  readonly dbsHeading: Locator;
  readonly dbsSubtitle: Locator;
  readonly dateInput: Locator;
  readonly dayPeriodButton: Locator;
  readonly weekPeriodButton: Locator;
  readonly monthPeriodButton: Locator;

  // ── Level tabs (4 sub-tabs)
  readonly supervisorLevelTab: Locator;
  readonly engineerLevelTab: Locator;
  readonly constructionManagerLevelTab: Locator;
  readonly pmLevelTab: Locator;

  // ── Supervisor tab — search state (when activity exists for chosen date)
  readonly supervisorSearchButton: Locator;
  readonly supervisorActivityBadge: Locator;

  // ── Supervisor tab — empty states
  readonly chooseSupervisorHeading: Locator;       // after picking, before selection
  readonly noSupervisorActivityHeading: Locator;   // when no DPR activity on date

  // ── Engineer / Site Manager tab — empty state
  readonly noEngineersHeading: Locator;

  // ── Construction Manager tab — empty state
  readonly noCmActivityHeading: Locator;

  // ── Project Manager tab — toolbar
  readonly exportExcelButton: Locator;
  readonly exportPdfButton: Locator;
  readonly recomputeDateButton: Locator;
  readonly recomputeRangeButton: Locator;

  // ── PM summary cards
  readonly engineersCountCard: Locator;
  readonly supervisorsCountCard: Locator;
  readonly dprsCountCard: Locator;
  readonly periodCard: Locator;

  // ── PM BOQ Value section
  readonly directBoqValueCard: Locator;
  readonly prelimBoqValueCard: Locator;
  readonly totalBoqValueCard: Locator;
  readonly pctAchievedCard: Locator;

  // ── PM P&L section
  readonly totalExpenseCard: Locator;
  readonly totalIncomeCard: Locator;
  readonly contributionCard: Locator;
  readonly contributionPctCard: Locator;

  // ── PM cost breakdown
  readonly materialCostCard: Locator;
  readonly manpowerCostCard: Locator;
  readonly adminCostCard: Locator;
  readonly machineryCostCard: Locator;
  readonly fuelCostCard: Locator;
  readonly subContractorCostCard: Locator;

  // ── PM cumulative section
  readonly cumulativeHeading: Locator;
  readonly cumulativeExpenseCard: Locator;
  readonly cumulativeIncomeCard: Locator;
  readonly cumulativeContributionCard: Locator;

  // ── PM group-by toggle
  readonly groupByEngineerButton: Locator;
  readonly groupByCmButton: Locator;

  // ── PM Equipment Deployment Register
  readonly equipmentDeploymentHeading: Locator;
  readonly equipmentDeploymentDescription: Locator;
  readonly equipmentTodayButton: Locator;
  readonly equipmentCumulativeButton: Locator;
  readonly noEquipmentDeployedHeading: Locator;
  readonly noEquipmentDeployedDescription: Locator;

  // ── PM Manpower Deployment Register
  readonly manpowerDeploymentHeading: Locator;
  readonly manpowerDeploymentDescription: Locator;
  readonly manpowerTodayButton: Locator;
  readonly manpowerCumulativeButton: Locator;
  readonly noManpowerDeployedHeading: Locator;
  readonly noManpowerDeployedDescription: Locator;

  // ── Supervisor tab — empty state description
  readonly noSupervisorActivityDescription: Locator;

  // ── Engineer tab — empty state description
  readonly noEngineersDescription: Locator;

  // ── CM tab — empty state description
  readonly noCmActivityDescription: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs
    this.breadcrumbProjects = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbDbs      = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('DBS');

    // Sub-nav current-page label (generic text, not a button)
    this.dbsTab = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('DBS');

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Daily Balance Sheet \(DBS\)/ }).first();

    // Page header & date/period controls
    this.dbsHeading = page.getByRole('heading', { name: 'Daily Balance Sheet', level: 1 });
    this.dbsSubtitle = page.locator('p').filter({ hasText: /supervisor.*engineer.*project rollup/ }).first();
    this.dateInput = page.getByText('Date').locator('xpath=..').getByRole('textbox');
    this.dayPeriodButton = page.getByRole('button', { name: 'Day', exact: true });
    this.weekPeriodButton = page.getByRole('button', { name: 'Week', exact: true });
    this.monthPeriodButton = page.getByRole('button', { name: 'Month', exact: true });

    // Level tabs
    this.supervisorLevelTab = page.getByRole('button', { name: 'Supervisor', exact: true });
    this.engineerLevelTab = page.getByRole('button', { name: 'Engineer / Site Manager', exact: true });
    this.constructionManagerLevelTab = page.getByRole('button', { name: 'Construction Manager', exact: true });
    this.pmLevelTab = page.getByRole('button', { name: 'Project Manager', exact: true });

    // Supervisor tab — search state
    this.supervisorSearchButton = page.getByRole('button', { name: 'Pick a supervisor…' });
    this.supervisorActivityBadge = page.locator('div').filter({ hasText: /\d+ supervisor with activity/ }).first();

    // Supervisor tab — empty states
    this.chooseSupervisorHeading = page.getByRole('heading', { name: 'Choose a supervisor', level: 3 });
    this.noSupervisorActivityHeading = page.getByRole('heading', { name: 'No supervisor activity on this date', level: 3 });

    // Engineer tab — empty state
    this.noEngineersHeading = page.getByRole('heading', { name: 'No engineers on the project team', level: 3 });

    // Construction Manager tab — empty state
    this.noCmActivityHeading = page.getByRole('heading', { name: 'No CM activity on this date', level: 3 });

    // PM toolbar
    this.exportExcelButton = page.getByRole('button', { name: 'Export Excel' });
    this.exportPdfButton = page.getByRole('button', { name: 'Export PDF' });
    this.recomputeDateButton = page.getByRole('button', { name: 'Recompute (this date)' });
    this.recomputeRangeButton = page.getByRole('button', { name: 'Recompute range' });

    // PM summary cards
    this.engineersCountCard = page.locator('div').filter({ hasText: /^Engineers$/ }).first();
    this.supervisorsCountCard = page.locator('div').filter({ hasText: /^Supervisors$/ }).first();
    this.dprsCountCard = page.locator('div').filter({ hasText: /^DPRs$/ }).first();
    this.periodCard = page.locator('div').filter({ hasText: /^Period$/ }).first();

    // PM BOQ Value section
    this.directBoqValueCard = page.locator('div').filter({ hasText: /^Direct BOQ Value$/ }).first();
    this.prelimBoqValueCard = page.locator('div').filter({ hasText: /^Prelim BOQ Value$/ }).first();
    this.totalBoqValueCard = page.locator('div').filter({ hasText: /^Total BOQ Value$/ }).first();
    this.pctAchievedCard = page.locator('div').filter({ hasText: /^% Achieved$/ }).first();

    // PM P&L
    this.totalExpenseCard = page.locator('div').filter({ hasText: /^Total Expense$/ }).first();
    this.totalIncomeCard = page.locator('div').filter({ hasText: /^Total Income$/ }).first();
    this.contributionCard = page.locator('div').filter({ hasText: /^Contribution$/ }).first();
    this.contributionPctCard = page.locator('div').filter({ hasText: /^Contribution %$/ }).first();

    // PM cost breakdown
    this.materialCostCard = page.locator('div').filter({ hasText: /^Material$/ }).first();
    this.manpowerCostCard = page.locator('div').filter({ hasText: /^Manpower$/ }).first();
    this.adminCostCard = page.locator('div').filter({ hasText: /^Admin \/ Catering$/ }).first();
    this.machineryCostCard = page.locator('div').filter({ hasText: /^Machinery$/ }).first();
    this.fuelCostCard = page.locator('div').filter({ hasText: /^Fuel$/ }).first();
    this.subContractorCostCard = page.locator('div').filter({ hasText: /^Sub-Contractor$/ }).first();

    // PM cumulative
    this.cumulativeHeading = page.getByRole('heading', { name: 'Cumulative to date', level: 3 });
    this.cumulativeExpenseCard = page.locator('div').filter({ hasText: /^Cumulative Expense$/ }).first();
    this.cumulativeIncomeCard = page.locator('div').filter({ hasText: /^Cumulative Income$/ }).first();
    this.cumulativeContributionCard = page.locator('div').filter({ hasText: /^Cumulative Contribution$/ }).first();

    // PM group-by toggle (Engineer / CM)
    this.groupByEngineerButton = page.getByText('Group rows by').locator('xpath=..').getByRole('button', { name: 'Engineer', exact: true });
    this.groupByCmButton = page.getByText('Group rows by').locator('xpath=..').getByRole('button', { name: 'CM', exact: true });

    // PM Equipment Deployment Register
    // Equipment section appears before Manpower, so Today/Cumulative use .first()
    this.equipmentDeploymentHeading = page.getByRole('heading', { name: 'Equipment Deployment Register', level: 3 });
    this.equipmentDeploymentDescription = page.getByText('Per equipment type, sliced by Construction Manager and shift.');
    this.equipmentTodayButton = page.getByRole('button', { name: 'Today', exact: true }).first();
    this.equipmentCumulativeButton = page.getByRole('button', { name: 'Cumulative', exact: true }).first();
    this.noEquipmentDeployedHeading = page.getByRole('heading', { name: 'No equipment deployed on this date', level: 3 });
    this.noEquipmentDeployedDescription = page.getByText('No DPR equipment rows submitted for this date — nothing to roll up.');

    // PM Manpower Deployment Register
    // Manpower section appears after Equipment, so Today/Cumulative use .last()
    this.manpowerDeploymentHeading = page.getByRole('heading', { name: 'Manpower Deployment Register', level: 3 });
    this.manpowerDeploymentDescription = page.getByText('Per trade, sliced by Construction Manager and shift.');
    this.manpowerTodayButton = page.getByRole('button', { name: 'Today', exact: true }).last();
    this.manpowerCumulativeButton = page.getByRole('button', { name: 'Cumulative', exact: true }).last();
    this.noManpowerDeployedHeading = page.getByRole('heading', { name: 'No manpower deployed on this date', level: 3 });
    this.noManpowerDeployedDescription = page.getByText('No DPR manpower rows submitted for this date — nothing to roll up.');

    // Empty state description paragraphs
    this.noSupervisorActivityDescription = page.getByText('No DPRs were submitted by supervisors for the chosen date.');
    this.noEngineersDescription = page.getByText('Add Engineers to the Project Team (Project → Team) so their daily costs can be rolled up.');
    this.noCmActivityDescription = page.getByText('No Construction Managers have downline DPR activity on the chosen date.');
  }

  // ── Navigation

  async navigateTo(projectId: string, tab: 'supervisor' | 'engineer' | 'cm' | 'pm' = 'supervisor', period: 'DAY' | 'WEEK' | 'MONTH' = 'DAY'): Promise<void> {
    const today = new Date().toISOString().split('T')[0];
    await this.goto(`/projects/${projectId}/dbs?tab=${tab}&date=${today}&period=${period}`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Period & date controls

  async setDate(date: string): Promise<void> {
    await this.dateInput.fill(date);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async selectPeriod(period: 'Day' | 'Week' | 'Month'): Promise<void> {
    const button = period === 'Day' ? this.dayPeriodButton
      : period === 'Week' ? this.weekPeriodButton
      : this.monthPeriodButton;
    await this.click(button);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Level tab switches

  async switchToSupervisorTab(): Promise<void> {
    await this.click(this.supervisorLevelTab);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async switchToEngineerTab(): Promise<void> {
    await this.click(this.engineerLevelTab);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async switchToConstructionManagerTab(): Promise<void> {
    await this.click(this.constructionManagerLevelTab);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async switchToPmTab(): Promise<void> {
    await this.click(this.pmLevelTab);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── KPI value getters (reads the displayed monetary/percentage text from each card)

  async getCardValue(cardLabel: Locator): Promise<string> {
    return ((await cardLabel.locator('xpath=..').locator('p, div').nth(1).textContent()) ?? '').trim();
  }

  async getDirectBoqValue(): Promise<string> {
    return ((await this.directBoqValueCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getPrelimBoqValue(): Promise<string> {
    return ((await this.prelimBoqValueCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getTotalBoqValue(): Promise<string> {
    return ((await this.totalBoqValueCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getPctAchieved(): Promise<string> {
    return ((await this.pctAchievedCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getTotalExpense(): Promise<string> {
    return ((await this.totalExpenseCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getTotalIncome(): Promise<string> {
    return ((await this.totalIncomeCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getContribution(): Promise<string> {
    return ((await this.contributionCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getContributionPct(): Promise<string> {
    return ((await this.contributionPctCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getCumulativeExpense(): Promise<string> {
    return ((await this.cumulativeExpenseCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getCumulativeIncome(): Promise<string> {
    return ((await this.cumulativeIncomeCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getCumulativeContribution(): Promise<string> {
    return ((await this.cumulativeContributionCard.locator('xpath=..').locator('p').first().textContent()) ?? '').trim();
  }

  async getEngineersCount(): Promise<string> {
    return ((await this.engineersCountCard.locator('xpath=..').locator('p, div').nth(1).textContent()) ?? '').trim();
  }

  async getSupervisorsCount(): Promise<string> {
    return ((await this.supervisorsCountCard.locator('xpath=..').locator('p, div').nth(1).textContent()) ?? '').trim();
  }

  async getDprsCount(): Promise<string> {
    return ((await this.dprsCountCard.locator('xpath=..').locator('p, div').nth(1).textContent()) ?? '').trim();
  }

  // ── PM tab actions

  async clickExportExcel(): Promise<void> {
    await this.click(this.exportExcelButton);
  }

  async clickExportPdf(): Promise<void> {
    await this.click(this.exportPdfButton);
  }

  async clickRecomputeDate(): Promise<void> {
    await this.click(this.recomputeDateButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickRecomputeRange(): Promise<void> {
    await this.click(this.recomputeRangeButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Verifications

  async verifyDbsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.dbsTab);
  }

  async verifyDbsPageElements(): Promise<void> {
    await this.verifyElementVisible(this.dbsHeading);
    await this.verifyElementVisible(this.dateInput);
    await this.verifyElementVisible(this.dayPeriodButton);
    await this.verifyElementVisible(this.weekPeriodButton);
    await this.verifyElementVisible(this.monthPeriodButton);
    await this.verifyElementVisible(this.supervisorLevelTab);
    await this.verifyElementVisible(this.engineerLevelTab);
    await this.verifyElementVisible(this.constructionManagerLevelTab);
    await this.verifyElementVisible(this.pmLevelTab);
  }

  async verifyPmTabElements(): Promise<void> {
    // Toolbar
    await this.verifyElementVisible(this.exportExcelButton);
    await this.verifyElementVisible(this.exportPdfButton);
    await this.verifyElementVisible(this.recomputeDateButton);
    await this.verifyElementVisible(this.recomputeRangeButton);
    // Summary cards
    await this.verifyElementVisible(this.engineersCountCard);
    await this.verifyElementVisible(this.supervisorsCountCard);
    await this.verifyElementVisible(this.dprsCountCard);
    await this.verifyElementVisible(this.periodCard);
    // BOQ value cards
    await this.verifyElementVisible(this.directBoqValueCard);
    await this.verifyElementVisible(this.prelimBoqValueCard);
    await this.verifyElementVisible(this.totalBoqValueCard);
    await this.verifyElementVisible(this.pctAchievedCard);
    // P&L cards
    await this.verifyElementVisible(this.totalExpenseCard);
    await this.verifyElementVisible(this.totalIncomeCard);
    await this.verifyElementVisible(this.contributionCard);
    await this.verifyElementVisible(this.contributionPctCard);
    // Cost breakdown cards
    await this.verifyElementVisible(this.materialCostCard);
    await this.verifyElementVisible(this.manpowerCostCard);
    await this.verifyElementVisible(this.adminCostCard);
    await this.verifyElementVisible(this.machineryCostCard);
    await this.verifyElementVisible(this.fuelCostCard);
    await this.verifyElementVisible(this.subContractorCostCard);
    // Cumulative section
    await this.verifyElementVisible(this.cumulativeHeading);
    await this.verifyElementVisible(this.cumulativeExpenseCard);
    await this.verifyElementVisible(this.cumulativeIncomeCard);
    await this.verifyElementVisible(this.cumulativeContributionCard);
    // Group-by toggle
    await this.verifyElementVisible(this.groupByEngineerButton);
    await this.verifyElementVisible(this.groupByCmButton);
    // Deployment registers
    await this.verifyElementVisible(this.equipmentDeploymentHeading);
    await this.verifyElementVisible(this.equipmentTodayButton);
    await this.verifyElementVisible(this.equipmentCumulativeButton);
    await this.verifyElementVisible(this.manpowerDeploymentHeading);
    await this.verifyElementVisible(this.manpowerTodayButton);
    await this.verifyElementVisible(this.manpowerCumulativeButton);
  }
}
