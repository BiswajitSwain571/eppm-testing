import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class SideNavPage extends BasePage {
  // Sidebar container
  readonly sidebar: Locator;
  readonly navContainer: Locator;

  // Section group headers
  readonly planSectionHeader: Locator;
  readonly executeSectionHeader: Locator;
  readonly controlSectionHeader: Locator;
  readonly hsePermitsSectionHeader: Locator;
  readonly resourcesSectionHeader: Locator;
  readonly masterDataSectionHeader: Locator;
  readonly adminSectionHeader: Locator;

  // PLAN section links
  readonly dashboardLink: Locator;
  readonly portfoliosLink: Locator;
  readonly projectsLink: Locator;
  readonly epsLink: Locator;
  readonly obsLink: Locator;
  readonly dashboardsLink: Locator;

  // EXECUTE section links
  readonly calendarsLink: Locator;

  // CONTROL section links
  readonly reportsLink: Locator;
  readonly analyticsLink: Locator;

  // HSE & PERMITS section links
  readonly permitsLink: Locator;
  readonly workflowReferenceLink: Locator;

  // RESOURCES section links
  readonly resourceTypesLink: Locator;
  readonly resourceRolesLink: Locator;
  readonly resourcesLink: Locator;
  readonly labourMasterLink: Locator;

  // MASTER DATA section links
  readonly categoriesLink: Locator;
  readonly employmentTypesLink: Locator;
  readonly skillsLink: Locator;
  readonly skillLevelsLink: Locator;
  readonly riskLibraryLink: Locator;
  readonly riskCategoriesLink: Locator;
  readonly workActivitiesLink: Locator;
  readonly productivityNormsLink: Locator;
  readonly projectCategoriesLink: Locator;
  readonly formulasLink: Locator;
  readonly subcontractorsLink: Locator;

  // ADMIN section links
  readonly usersLink: Locator;
  readonly profilesLink: Locator;
  readonly organisationsLink: Locator;
  readonly userAccessLink: Locator;
  readonly riskScoringMatrixLink: Locator;
  readonly wbsTemplatesLink: Locator;
  readonly unitRateMasterLink: Locator;
  readonly costAccountsLink: Locator;
  readonly integrationsLink: Locator;
  readonly userDefinedFieldsLink: Locator;
  readonly settingsLink: Locator;

  constructor(page: Page) {
    super(page);

    this.sidebar = page.locator('aside');
    this.navContainer = page.locator('aside nav').first();

    // Section headers
    const sectionHeaders = this.navContainer.locator('div[class*="tracking-"]');
    this.planSectionHeader = sectionHeaders.filter({ hasText: 'Plan' });
    this.executeSectionHeader = sectionHeaders.filter({ hasText: 'Execute' });
    this.controlSectionHeader = sectionHeaders.filter({ hasText: 'Control' });
    this.hsePermitsSectionHeader = sectionHeaders.filter({ hasText: 'HSE & Permits' });
    this.resourcesSectionHeader = sectionHeaders.filter({ hasText: 'Resources' });
    this.masterDataSectionHeader = sectionHeaders.filter({ hasText: 'Master Data' });
    this.adminSectionHeader = sectionHeaders.filter({ hasText: 'Admin' });

    // PLAN
    this.dashboardLink = this.navContainer.locator('a[href="/"]');
    this.portfoliosLink = this.navContainer.locator('a[href="/portfolios"]');
    this.projectsLink = this.navContainer.locator('a[href="/projects"]');
    this.epsLink = this.navContainer.locator('a[href="/eps"]');
    this.obsLink = this.navContainer.locator('a[href="/obs"]');
    this.dashboardsLink = this.navContainer.locator('a[href="/dashboards"]');

    // EXECUTE
    this.calendarsLink = this.navContainer.locator('a[href="/admin/calendars"]');

    // CONTROL
    this.reportsLink = this.navContainer.locator('a[href="/reports"]');
    this.analyticsLink = this.navContainer.locator('a[href="/analytics"]');

    // HSE & PERMITS
    this.permitsLink = this.navContainer.locator('a[href="/permits"]');
    this.workflowReferenceLink = this.navContainer.locator('a[href="/permits/workflow"]');

    // RESOURCES
    this.resourceTypesLink = this.navContainer.locator('a[href="/admin/resource-types"]');
    this.resourceRolesLink = this.navContainer.locator('a[href="/admin/resource-roles"]');
    this.resourcesLink = this.navContainer.locator('a[href="/resources"]');
    this.labourMasterLink = this.navContainer.locator('a[href="/labour-master"]');

    // MASTER DATA
    this.categoriesLink = this.navContainer.locator('a[href="/admin/manpower-categories"]');
    this.employmentTypesLink = this.navContainer.locator('a[href="/admin/employment-types"]');
    this.skillsLink = this.navContainer.locator('a[href="/admin/skills"]');
    this.skillLevelsLink = this.navContainer.locator('a[href="/admin/skill-levels"]');
    this.riskLibraryLink = this.navContainer.locator('a[href="/admin/risk-library"]');
    this.riskCategoriesLink = this.navContainer.locator('a[href="/admin/risk-categories"]');
    this.workActivitiesLink = this.navContainer.locator('a[href="/admin/work-activities"]');
    this.productivityNormsLink = this.navContainer.locator('a[href="/admin/productivity-norms"]');
    this.projectCategoriesLink = this.navContainer.locator('a[href="/admin/project-categories"]');
    this.formulasLink = this.navContainer.locator('a[href="/admin/formulas"]');
    this.subcontractorsLink = this.navContainer.locator('a[href="/admin/subcontractors"]');

    // ADMIN
    this.usersLink = this.navContainer.locator('a[href="/admin/users"]');
    this.profilesLink = this.navContainer.locator('a[href="/admin/profiles"]');
    this.organisationsLink = this.navContainer.locator('a[href="/admin/organisations"]');
    this.userAccessLink = this.navContainer.locator('a[href="/admin/user-access"]');
    this.riskScoringMatrixLink = this.navContainer.locator('a[href="/admin/risk-scoring-matrix"]');
    this.wbsTemplatesLink = this.navContainer.locator('a[href="/admin/wbs-templates"]');
    this.unitRateMasterLink = this.navContainer.locator('a[href="/admin/unit-rate-master"]');
    this.costAccountsLink = this.navContainer.locator('a[href="/admin/cost-accounts"]');
    this.integrationsLink = this.navContainer.locator('a[href="/admin/integrations"]');
    this.userDefinedFieldsLink = this.navContainer.locator('a[href="/admin/udf"]');
    this.settingsLink = this.navContainer.locator('a[href="/admin/settings"]');
  }

  async verifySidebarVisible(): Promise<void> {
    await this.verifyElementVisible(this.sidebar);
    await this.verifyElementVisible(this.navContainer);
  }

  async verifySectionHeadersVisible(): Promise<void> {
    await this.verifyElementVisible(this.planSectionHeader);
    await this.verifyElementVisible(this.executeSectionHeader);
    await this.verifyElementVisible(this.controlSectionHeader);
    await this.verifyElementVisible(this.hsePermitsSectionHeader);
    await this.verifyElementVisible(this.resourcesSectionHeader);
    await this.verifyElementVisible(this.masterDataSectionHeader);
    await this.verifyElementVisible(this.adminSectionHeader);
  }

  async clickNavItem(link: Locator): Promise<void> {
    await this.click(link);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async getActiveNavItemText(): Promise<string> {
    const active = this.navContainer.locator('a[class*="font-semibold"]');
    return this.getText(active.locator('span.truncate'));
  }

  async getAllNavItemTexts(): Promise<string[]> {
    const allLinks = [
      // Plan
      this.dashboardLink, this.portfoliosLink, this.projectsLink,
      this.epsLink, this.obsLink, this.dashboardsLink,
      // Execute
      this.calendarsLink,
      // Control
      this.reportsLink, this.analyticsLink,
      // HSE & Permits
      this.permitsLink, this.workflowReferenceLink,
      // Resources
      this.resourceTypesLink, this.resourceRolesLink, this.resourcesLink, this.labourMasterLink,
      // Master Data
      this.categoriesLink, this.employmentTypesLink, this.skillsLink, this.skillLevelsLink,
      this.riskLibraryLink, this.riskCategoriesLink, this.workActivitiesLink,
      this.productivityNormsLink, this.projectCategoriesLink, this.formulasLink,
      // Admin
      this.usersLink, this.profilesLink, this.organisationsLink, this.userAccessLink,
      this.riskScoringMatrixLink, this.wbsTemplatesLink, this.unitRateMasterLink,
      this.costAccountsLink, this.integrationsLink, this.userDefinedFieldsLink, this.settingsLink,
    ];
    const texts: string[] = [];
    for (const link of allLinks) {
      const span = link.locator('span.truncate');
      const text = ((await span.textContent()) || '').trim();
      if (text) texts.push(text);
    }
    return texts;
  }

  async verifyNavItemVisible(link: Locator): Promise<void> {
    await this.verifyElementVisible(link);
  }
}
