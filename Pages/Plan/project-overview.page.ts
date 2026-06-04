import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectOverviewPage extends BasePage {
  // Navigation
  readonly projectHubLink: Locator;
  readonly breadcrumbProjects: Locator;
  readonly tipBanner: Locator;
  readonly openDashboardsButton: Locator;

  // KPI cards (top row)
  readonly overallProgressCard: Locator;
  readonly budgetUtilisedCard: Locator;
  readonly tasksCompletedCard: Locator;
  readonly openIssuesCard: Locator;

  // Main content sections
  readonly timelinePreviewHeading: Locator;
  readonly projectHealthHeading: Locator;
  readonly healthLegendOnTrack: Locator;
  readonly healthLegendAtRisk: Locator;
  readonly healthLegendDelayed: Locator;
  readonly workPackageStatusHeading: Locator;
  readonly workPackageTable: Locator;
  readonly activeAlertsHeading: Locator;
  readonly siteConditionsHeading: Locator;

  // Project Details sidebar
  readonly projectSetupHeading: Locator;
  readonly codeHeading: Locator;
  readonly statusHeading: Locator;
  readonly activateProjectButton: Locator;
  readonly descriptionHeading: Locator;
  readonly documentsHeading: Locator;
  readonly openDocumentsButton: Locator;
  readonly plannedStartDateHeading: Locator;
  readonly plannedFinishDateHeading: Locator;
  readonly priorityHeading: Locator;
  readonly dataDateHeading: Locator;
  readonly setBudgetButton: Locator;
  readonly budgetAtCompletionHeading: Locator;
  readonly projectCategoryHeading: Locator;
  readonly primaryContractHeading: Locator;
  readonly kpiHeading: Locator;
  readonly recalculateButton: Locator;

  // Aliases kept for project-overview-wbs-activities.spec.ts
  readonly projectCodeCard: Locator;
  readonly descriptionSection: Locator;
  readonly plannedFinishDate: Locator;

  constructor(page: Page) {
    super(page);

    this.projectHubLink = page.getByRole('link', { name: 'Project Hub' });
    this.breadcrumbProjects = page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Projects' });
    this.tipBanner = page.locator('div', { hasText: 'Tip · Project Overview' }).first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    this.overallProgressCard = page.locator('div', { hasText: 'Overall Progress' }).first();
    this.budgetUtilisedCard = page.locator('div', { hasText: 'Budget Utilised' }).first();
    this.tasksCompletedCard = page.locator('div', { hasText: 'Tasks Completed' }).first();
    this.openIssuesCard = page.locator('div', { hasText: 'Open Issues' }).first();

    this.timelinePreviewHeading = page.getByRole('heading', { name: 'Project Timeline Preview' });
    this.projectHealthHeading = page.getByRole('heading', { name: 'Project Health' });
    this.healthLegendOnTrack = page.getByText('On Track', { exact: true });
    this.healthLegendAtRisk = page.getByText('At Risk', { exact: true });
    this.healthLegendDelayed = page.getByText('Delayed', { exact: true });
    this.workPackageStatusHeading = page.getByRole('heading', { name: 'Work Package Status' });
    this.workPackageTable = page.getByRole('table').filter({ has: page.getByRole('columnheader', { name: 'Package' }) });
    this.activeAlertsHeading = page.getByRole('heading', { name: 'Active Alerts' });
    this.siteConditionsHeading = page.getByRole('heading', { name: 'Site Conditions' });

    this.projectSetupHeading = page.getByRole('heading', { name: 'Project Setup' });
    this.codeHeading = page.getByRole('heading', { name: 'Code', level: 3 });
    this.statusHeading = page.getByRole('heading', { name: 'Status', level: 3 });
    this.activateProjectButton = page.getByRole('button', { name: 'Activate Project' });
    this.descriptionHeading = page.getByRole('heading', { name: 'Description', level: 3 });
    this.documentsHeading = page.getByRole('heading', { name: 'Documents', level: 3 });
    this.openDocumentsButton = page.getByRole('button', { name: 'Open Documents' });
    this.plannedStartDateHeading = page.getByRole('heading', { name: 'Planned Start Date' });
    this.plannedFinishDateHeading = page.getByRole('heading', { name: 'Planned Finish Date' });
    this.priorityHeading = page.getByRole('heading', { name: 'Priority', level: 3 });
    this.dataDateHeading = page.getByRole('heading', { name: 'Data Date' });
    this.budgetAtCompletionHeading = page.getByRole('heading', { name: 'Budget at Completion (BAC)' });
    this.setBudgetButton = page.getByRole('button', { name: 'Set Budget' });
    this.projectCategoryHeading = page.getByRole('heading', { name: 'Project Category & Corridor' });
    this.primaryContractHeading = page.getByRole('heading', { name: 'Primary Contract' });
    this.kpiHeading = page.getByRole('heading', { name: 'Key Performance Indicators' });
    this.recalculateButton = page.getByRole('button', { name: 'Recalculate' });

    this.projectCodeCard = page.getByRole('heading', { name: 'Code', level: 3 }).locator('..');
    this.descriptionSection = page.getByRole('heading', { name: 'Description', level: 3 }).locator('..');
    this.plannedFinishDate = page.getByRole('heading', { name: 'Planned Finish Date' }).locator('..');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=overview`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyOverviewTabActive(): Promise<void> {
    await this.verifyElementVisible(this.tipBanner);
  }

  async verifyProjectName(name: string): Promise<void> {
    await this.verifyText(this.breadcrumbProjects.locator('..').locator('..').locator('span').last(), name);
  }
}