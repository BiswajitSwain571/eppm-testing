import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProgrammeDashboardPage extends BasePage {
  // Header
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly refreshButton: Locator;
  readonly portfolioScorecardButton: Locator;
  readonly newProjectButton: Locator;
  readonly dateDisplay: Locator;
  readonly breadcrumbDashboard: Locator;

  // Top-level KPI cards
  readonly totalProjectValueCard: Locator;
  readonly activeProjectsCard: Locator;
  readonly atRiskActiveCard: Locator;
  readonly criticalRisksCard: Locator;
  readonly overdueTasksCard: Locator;

  // Secondary metrics row
  readonly totalActivitiesMetric: Locator;
  readonly criticalPathMetric: Locator;
  readonly resourcesMetric: Locator;
  readonly spentMetric: Locator;
  readonly committedMetric: Locator;
  readonly healthScoreCard: Locator;

  // Project lifecycle section
  readonly projectLifecycleSection: Locator;
  readonly lifecycleTotal: Locator;
  readonly lifecyclePlannedBar: Locator;
  readonly lifecycleActiveBar: Locator;
  readonly lifecycleCompletedBar: Locator;

  // Section headings (h2)
  readonly recentProjectsSection: Locator;
  readonly ragMixSection: Locator;
  readonly topDelayedProjectsSection: Locator;
  readonly topCriticalRisksSection: Locator;
  readonly nextSixMonthsCashSection: Locator;
  readonly jumpBackInSection: Locator;

  // Recent projects
  readonly viewAllProjectsLink: Locator;

  // RAG mix
  readonly onTrackBadge: Locator;
  readonly atRiskBadge: Locator;
  readonly criticalBadge: Locator;

  // Top delayed projects
  readonly seeAllDelayedLink: Locator;

  // Top critical risks
  readonly riskRegisterLink: Locator;

  // Next 6 months cash
  readonly cashDetailLink: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.refreshButton = page.locator('button:has-text("Refresh")');
    this.portfolioScorecardButton = page.locator('button:has-text("Portfolio scorecard")');
    this.newProjectButton = page.locator('a[href="/projects/new"]').last();
    this.dateDisplay = page.locator('text=/TODAY.*MAY|TODAY.*\d{4}/i').first();
    this.breadcrumbDashboard = page.locator('text=Dashboard').first();

    // KPI cards
    this.totalProjectValueCard = page.locator('div:has-text("TOTAL PROJECT VALUE")').first();
    this.activeProjectsCard = page.locator('div:has-text("ACTIVE PROJECTS")').first();
    this.atRiskActiveCard = page.locator('div:has-text("AT-RISK ACTIVE")').first();
    this.criticalRisksCard = page.locator('div:has-text("CRITICAL RISKS")').first();
    this.overdueTasksCard = page.locator('div:has-text("OVERDUE TASKS")').first();

    // Secondary metrics
    this.totalActivitiesMetric = page.locator('div:has-text("TOTAL ACTIVITIES")').first();
    this.criticalPathMetric = page.locator('div:has-text("CRITICAL PATH")').first();
    this.resourcesMetric = page.locator('div:has-text("RESOURCES")').first();
    this.spentMetric = page.locator('div:has-text("SPENT")').first();
    this.committedMetric = page.locator('div:has-text("COMMITTED")').first();
    this.healthScoreCard = page.locator('div:has-text("HEALTH SCORE")').first();

    // Project lifecycle
    this.projectLifecycleSection = page.locator('div:has-text("Project lifecycle")').first();
    this.lifecycleTotal = page.locator('div:has-text("TOTAL")').first();
    this.lifecyclePlannedBar = page.locator('div:has-text("PLANNED")').first();
    this.lifecycleActiveBar = page.locator('div:has-text("ACTIVE")').first();
    this.lifecycleCompletedBar = page.locator('div:has-text("COMPLETED")').first();

    // Section headings
    this.recentProjectsSection = page.locator('h2:has-text("Recent projects")');
    this.ragMixSection = page.locator('h2:has-text("RAG mix")');
    this.topDelayedProjectsSection = page.locator('h2:has-text("Top delayed projects")');
    this.topCriticalRisksSection = page.locator('h2:has-text("Top critical risks")');
    this.nextSixMonthsCashSection = page.locator('h2:has-text("Next 6 months")');
    this.jumpBackInSection = page.locator('h2:has-text("Jump back in")');

    // Recent projects
    this.viewAllProjectsLink = page.locator('a:has-text("View all")');

    // RAG mix
    this.onTrackBadge = page.locator('div:has-text("ON TRACK")').first();
    this.atRiskBadge = page.locator('div:has-text("AT RISK")').first();
    this.criticalBadge = page.locator('div:has-text("CRITICAL")').first();

    // Top delayed
    this.seeAllDelayedLink = page.locator('a:has-text("See all")');

    // Critical risks
    this.riskRegisterLink = page.locator('a:has-text("Risk register")');

    // Cash
    this.cashDetailLink = page.locator('a:has-text("Detail")');
  }

  async navigateToProgrammeDashboard(): Promise<void> {
    await this.goto('/dashboard');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Programme command centre');
  }

  async verifyRefreshButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.refreshButton);
  }

  async verifyPortfolioScorecardButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.portfolioScorecardButton);
  }

  async verifyKpiCards(): Promise<void> {
    await this.verifyElementVisible(this.totalProjectValueCard);
    await this.verifyElementVisible(this.activeProjectsCard);
    await this.verifyElementVisible(this.atRiskActiveCard);
    await this.verifyElementVisible(this.criticalRisksCard);
    await this.verifyElementVisible(this.overdueTasksCard);
  }

  async verifySecondaryMetrics(): Promise<void> {
    await this.verifyElementVisible(this.totalActivitiesMetric);
    await this.verifyElementVisible(this.criticalPathMetric);
    await this.verifyElementVisible(this.resourcesMetric);
    await this.verifyElementVisible(this.spentMetric);
    await this.verifyElementVisible(this.committedMetric);
    await this.verifyElementVisible(this.healthScoreCard);
  }

  async verifyProjectLifecycleSection(): Promise<void> {
    await this.verifyElementVisible(this.projectLifecycleSection);
    await this.verifyElementVisible(this.lifecyclePlannedBar);
    await this.verifyElementVisible(this.lifecycleActiveBar);
    await this.verifyElementVisible(this.lifecycleCompletedBar);
  }

  async verifyAllSectionHeadings(): Promise<void> {
    await this.verifyElementVisible(this.recentProjectsSection);
    await this.verifyElementVisible(this.ragMixSection);
    await this.verifyElementVisible(this.topDelayedProjectsSection);
    await this.verifyElementVisible(this.topCriticalRisksSection);
    await this.verifyElementVisible(this.nextSixMonthsCashSection);
    await this.verifyElementVisible(this.jumpBackInSection);
  }

  async verifyRagMixBadges(): Promise<void> {
    await this.verifyElementVisible(this.onTrackBadge);
    await this.verifyElementVisible(this.atRiskBadge);
    await this.verifyElementVisible(this.criticalBadge);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyRefreshButtonVisible();
    await this.verifyPortfolioScorecardButtonVisible();
    await this.verifyKpiCards();
    await this.verifySecondaryMetrics();
    await this.verifyProjectLifecycleSection();
    await this.verifyAllSectionHeadings();
  }

  async clickRefresh(): Promise<void> {
    await this.click(this.refreshButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickPortfolioScorecard(): Promise<void> {
    await this.click(this.portfolioScorecardButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }
}
