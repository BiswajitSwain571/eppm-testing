import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class DashboardPage extends BasePage {
  // Header area
  readonly greetingHeading: Locator;
  readonly adminBadge: Locator;
  readonly dateDisplay: Locator;
  readonly subtitle: Locator;
  readonly viewProgrammeDashboardLink: Locator;
  readonly newProjectButton: Locator;
  readonly searchButton: Locator;

  // FOR YOU section
  readonly forYouHeading: Locator;
  readonly forYouMasterDataCard: Locator;
  readonly forYouAddUserCard: Locator;
  readonly forYouProgrammeDashboardCard: Locator;
  readonly forYouIntegrationsCard: Locator;

  // ALL TOOLS section
  readonly allToolsHeading: Locator;

  // Plan group (SHAPE THE WORK)
  readonly planGroupHeading: Locator;
  readonly projectsLink: Locator;
  readonly epsLink: Locator;
  readonly obsLink: Locator;
  readonly portfoliosLink: Locator;
  readonly wbsTemplatesLink: Locator;

  // Run group (DAY-TO-DAY EXECUTION)
  readonly runGroupHeading: Locator;
  readonly calendarsLink: Locator;
  readonly permitsLink: Locator;
  readonly resourcesLink: Locator;
  readonly labourMasterLink: Locator;

  // Analyze group (INSIGHTS & REPORTING)
  readonly analyzeGroupHeading: Locator;
  readonly programmeDashboardLink: Locator;
  readonly dashboardsLink: Locator;
  readonly reportsLink: Locator;
  readonly analyticsLink: Locator;
  readonly riskRegisterLink: Locator;

  // Configure group (SET UP THE SYSTEM)
  readonly configureGroupHeading: Locator;
  readonly masterDataLink: Locator;
  readonly riskLibraryLink: Locator;
  readonly usersLink: Locator;
  readonly integrationsLink: Locator;

  constructor(page: Page) {
    super(page);

    // Header area
    this.greetingHeading = page.locator('h1');
    this.adminBadge = page.locator('text=ADMIN').first();
    this.dateDisplay = page.locator('text=/Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday/').first();
    this.subtitle = page.locator('text=Pick up where you left off');
    this.viewProgrammeDashboardLink = page.locator('a:has-text("View programme dashboard")');
    this.newProjectButton = page.locator('a[href="/projects/new"]').last();
    this.searchButton = page.locator('button:has-text("Search projects")');

    // FOR YOU section
    this.forYouHeading = page.locator('h2:has-text("For you"), text=FOR YOU').first();
    this.forYouMasterDataCard = page.locator('a[href="/admin/manpower-categories"]:has-text("Master data")');
    this.forYouAddUserCard = page.locator('a[href="/admin/users"]:has-text("Add a user")');
    this.forYouProgrammeDashboardCard = page.locator('a[href="/dashboard"]:has-text("Programme dashboard")').first();
    this.forYouIntegrationsCard = page.locator('a[href="/admin/integrations"]:has-text("Integrations")');

    // ALL TOOLS section
    this.allToolsHeading = page.locator('text=ALL TOOLS, h2:has-text("All tools")').first();

    // Plan group
    this.planGroupHeading = page.locator('text=SHAPE THE WORK, text=Plan').first();
    this.projectsLink = page.locator('a[href="/projects"]:has-text("Projects›")');
    this.epsLink = page.locator('a[href="/eps"]:has-text("EPS›")');
    this.obsLink = page.locator('a[href="/obs"]:has-text("OBS›")');
    this.portfoliosLink = page.locator('a[href="/portfolios"]:has-text("Portfolios›")');
    this.wbsTemplatesLink = page.locator('a[href="/admin/wbs-templates"]:has-text("WBS templates›")');

    // Run group
    this.runGroupHeading = page.locator('text=DAY-TO-DAY EXECUTION').first();
    this.calendarsLink = page.locator('a[href="/admin/calendars"]:has-text("Calendars›")');
    this.permitsLink = page.locator('a[href="/permits"]:has-text("Permits›")');
    this.resourcesLink = page.locator('a[href="/resources"]:has-text("Resources›")');
    this.labourMasterLink = page.locator('a[href="/labour-master"]:has-text("Labour master›")');

    // Analyze group
    this.analyzeGroupHeading = page.locator('text=INSIGHTS & REPORTING').first();
    this.programmeDashboardLink = page.locator('a[href="/dashboard"]:has-text("Programme dashboard›")');
    this.dashboardsLink = page.locator('a[href="/dashboards"]:has-text("Dashboards›")');
    this.reportsLink = page.locator('a[href="/reports"]:has-text("Reports›")');
    this.analyticsLink = page.locator('a[href="/analytics"]:has-text("Analytics›")');
    this.riskRegisterLink = page.locator('a[href="/reports/risk-register"]:has-text("Risk register›")');

    // Configure group
    this.configureGroupHeading = page.locator('text=SET UP THE SYSTEM').first();
    this.masterDataLink = page.locator('a[href="/admin/manpower-categories"]:has-text("Master data›")');
    this.riskLibraryLink = page.locator('a[href="/admin/risk-library"]:has-text("Risk library›")');
    this.usersLink = page.locator('a[href="/admin/users"]:has-text("Users›")');
    this.integrationsLink = page.locator('a[href="/admin/integrations"]:has-text("Integrations›")');
  }

  async navigateToDashboard(): Promise<void> {
    await this.goto('/');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyGreetingVisible(): Promise<void> {
    await this.verifyElementVisible(this.greetingHeading);
  }

  async verifySubtitleVisible(): Promise<void> {
    await this.verifyElementVisible(this.subtitle);
  }

  async verifyViewProgrammeDashboardLinkVisible(): Promise<void> {
    await this.verifyElementVisible(this.viewProgrammeDashboardLink);
  }

  async verifyForYouSection(): Promise<void> {
    await this.verifyElementVisible(this.forYouMasterDataCard);
    await this.verifyElementVisible(this.forYouAddUserCard);
    await this.verifyElementVisible(this.forYouProgrammeDashboardCard);
    await this.verifyElementVisible(this.forYouIntegrationsCard);
  }

  async verifyPlanGroupLinks(): Promise<void> {
    await this.verifyElementVisible(this.projectsLink);
    await this.verifyElementVisible(this.epsLink);
    await this.verifyElementVisible(this.obsLink);
    await this.verifyElementVisible(this.portfoliosLink);
    await this.verifyElementVisible(this.wbsTemplatesLink);
  }

  async verifyRunGroupLinks(): Promise<void> {
    await this.verifyElementVisible(this.calendarsLink);
    await this.verifyElementVisible(this.permitsLink);
    await this.verifyElementVisible(this.resourcesLink);
    await this.verifyElementVisible(this.labourMasterLink);
  }

  async verifyAnalyzeGroupLinks(): Promise<void> {
    await this.verifyElementVisible(this.programmeDashboardLink);
    await this.verifyElementVisible(this.dashboardsLink);
    await this.verifyElementVisible(this.reportsLink);
    await this.verifyElementVisible(this.analyticsLink);
    await this.verifyElementVisible(this.riskRegisterLink);
  }

  async verifyConfigureGroupLinks(): Promise<void> {
    await this.verifyElementVisible(this.masterDataLink);
    await this.verifyElementVisible(this.riskLibraryLink);
    await this.verifyElementVisible(this.usersLink);
    await this.verifyElementVisible(this.integrationsLink);
  }

  async verifyAllToolsSection(): Promise<void> {
    await this.verifyPlanGroupLinks();
    await this.verifyRunGroupLinks();
    await this.verifyAnalyzeGroupLinks();
    await this.verifyConfigureGroupLinks();
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyGreetingVisible();
    await this.verifySubtitleVisible();
    await this.verifyViewProgrammeDashboardLinkVisible();
    await this.verifyForYouSection();
    await this.verifyAllToolsSection();
  }

  async clickViewProgrammeDashboard(): Promise<void> {
    await this.click(this.viewProgrammeDashboardLink);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }
}
