import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectTeamPage extends BasePage {
  // ── Header ─────────────────────────────────────────────────────────────────
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbProjects: Locator;
  readonly breadcrumbTeam: Locator;

  // ── Tab navigation ─────────────────────────────────────────────────────────
  readonly teamTab: Locator;

  // ── Tip banner ─────────────────────────────────────────────────────────────
  readonly tipBanner: Locator;

  // ── Page heading & subtitle ────────────────────────────────────────────────
  readonly teamHeading: Locator;
  readonly teamSubtitle: Locator;

  // ── Toolbar ────────────────────────────────────────────────────────────────
  readonly addTeamMemberButton: Locator;

  // ── Empty state ────────────────────────────────────────────────────────────
  readonly emptyStateHeading: Locator;
  readonly emptyStateParagraph: Locator;

  // ── Add team member dialog ─────────────────────────────────────────────────
  readonly addMemberDialog: Locator;
  readonly addMemberDialogHeading: Locator;
  readonly addMemberDialogCloseButton: Locator;
  readonly userPickerButton: Locator;
  readonly roleOnProjectSelect: Locator;
  readonly reportsToSection: Locator;
  readonly activeFromInput: Locator;
  readonly activeToInput: Locator;
  readonly cancelAddMemberButton: Locator;
  readonly addMemberSubmitButton: Locator;

  // ── Backward-compat aliases ────────────────────────────────────────────────
  readonly addMemberButton: Locator;
  readonly roleSelect: Locator;
  readonly confirmAddButton: Locator;
  readonly cancelAddButton: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName          = page.locator('h1').first();
    this.projectCode          = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs
    this.breadcrumbProjects = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByRole('link', { name: 'Projects' });
    this.breadcrumbTeam     = page.getByRole('navigation', { name: 'Breadcrumbs' }).getByText('Team');

    // Tab navigation
    this.teamTab = page.getByRole('button', { name: 'Team', exact: true });

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Project Team/ }).first();

    // Page heading & subtitle
    this.teamHeading  = page.getByRole('heading', { name: 'Project Team', level: 1 });
    this.teamSubtitle = page.locator('p').filter({ hasText: /Drives DBS rollup/ }).first();

    // Toolbar
    this.addTeamMemberButton = page.getByRole('button', { name: 'Add team member' });

    // Empty state
    this.emptyStateHeading   = page.getByRole('heading', { name: 'No team yet', level: 3 });
    this.emptyStateParagraph = page.locator('p').filter({ hasText: /Add a Project Manager first/ }).first();

    // Add team member dialog
    this.addMemberDialog            = page.getByRole('dialog', { name: 'Add team member' });
    this.addMemberDialogHeading     = this.addMemberDialog.getByRole('heading', { name: 'Add team member', level: 2 });
    this.addMemberDialogCloseButton = this.addMemberDialog.getByRole('button', { name: 'Close' });
    this.userPickerButton           = this.addMemberDialog.getByRole('button', { name: 'Search users by name or code…' });
    this.roleOnProjectSelect        = this.addMemberDialog.getByRole('combobox');
    this.reportsToSection           = this.addMemberDialog.locator('div').filter({ hasText: /^Reports to/ }).first();
    this.activeFromInput            = this.addMemberDialog.getByRole('textbox').first();
    this.activeToInput              = this.addMemberDialog.getByRole('textbox').last();
    this.cancelAddMemberButton      = this.addMemberDialog.getByRole('button', { name: 'Cancel' });
    this.addMemberSubmitButton      = this.addMemberDialog.getByRole('button', { name: 'Add member' });

    // Backward-compat aliases
    this.addMemberButton  = this.addTeamMemberButton;
    this.roleSelect       = this.roleOnProjectSelect;
    this.confirmAddButton = this.addMemberSubmitButton;
    this.cancelAddButton  = this.cancelAddMemberButton;
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/team`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.teamHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── Verifications ──────────────────────────────────────────────────────────

  async verifyTeamTabActive(): Promise<void> {
    await this.verifyElementVisible(this.teamTab);
  }

  async verifyTeamPageElements(): Promise<void> {
    await this.verifyElementVisible(this.teamHeading);
    await this.verifyElementVisible(this.teamSubtitle);
    await this.verifyElementVisible(this.addTeamMemberButton);
  }

  async verifyTipBanner(): Promise<void> {
    await this.verifyElementVisible(this.tipBanner);
  }

  async verifyEmptyState(): Promise<void> {
    await this.verifyElementVisible(this.emptyStateHeading);
    await this.verifyElementVisible(this.emptyStateParagraph);
  }

  // ── Add team member dialog ─────────────────────────────────────────────────

  async openAddMemberDialog(): Promise<void> {
    await this.addTeamMemberButton.dispatchEvent('click');
    await this.addMemberDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddMemberDialogElements(): Promise<void> {
    await this.verifyElementVisible(this.addMemberDialogHeading);
    await this.verifyElementVisible(this.addMemberDialogCloseButton);
    await this.verifyElementVisible(this.userPickerButton);
    await this.verifyElementVisible(this.roleOnProjectSelect);
    await this.verifyElementVisible(this.reportsToSection);
    await this.verifyElementVisible(this.activeFromInput);
    await this.verifyElementVisible(this.activeToInput);
    await this.verifyElementVisible(this.cancelAddMemberButton);
    await this.verifyElementVisible(this.addMemberSubmitButton);
  }

  async cancelAddMemberDialog(): Promise<void> {
    await this.cancelAddMemberButton.dispatchEvent('click');
    await this.addMemberDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async closeAddMemberDialog(): Promise<void> {
    await this.addMemberDialogCloseButton.dispatchEvent('click');
    await this.addMemberDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async selectRoleOnProject(role: string): Promise<void> {
    await this.selectOption(this.roleOnProjectSelect, role);
  }
}