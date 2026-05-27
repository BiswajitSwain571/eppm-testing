import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectTeamPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;

  // ── Tab navigation
  readonly teamTab: Locator;

  // ── Team section
  readonly teamHeading: Locator;
  readonly addMemberButton: Locator;
  readonly searchInput: Locator;
  readonly teamTable: Locator;
  readonly teamTableRows: Locator;
  readonly memberCountLabel: Locator;

  // ── Add member dialog
  readonly addMemberDialog: Locator;
  readonly addMemberDialogHeading: Locator;
  readonly memberSearchInput: Locator;
  readonly roleSelect: Locator;
  readonly confirmAddButton: Locator;
  readonly cancelAddButton: Locator;

  // ── Row actions
  readonly removeMemberButtons: Locator;
  readonly changeRoleButtons: Locator;

  constructor(page: Page) {
    super(page);

    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();

    this.teamTab = page.getByRole('button', { name: 'Team', exact: true });

    this.teamHeading = page.getByRole('heading', { name: /team/i });
    this.addMemberButton = page.getByRole('button', { name: /add member/i });
    this.searchInput = page.locator('input[placeholder*="Search" i], input[type="search"]').first();
    this.teamTable = page.getByRole('table');
    this.teamTableRows = page.locator('table tbody tr');
    this.memberCountLabel = page.locator('[data-testid="member-count"], .member-count').first();

    this.addMemberDialog = page.getByRole('dialog');
    this.addMemberDialogHeading = this.addMemberDialog.getByRole('heading').first();
    this.memberSearchInput = this.addMemberDialog.locator('input[placeholder*="Search" i], input[type="search"]').first();
    this.roleSelect = this.addMemberDialog.getByRole('combobox').first();
    this.confirmAddButton = this.addMemberDialog.getByRole('button', { name: /add|confirm|save/i }).first();
    this.cancelAddButton = this.addMemberDialog.getByRole('button', { name: /cancel/i });

    this.removeMemberButtons = page.getByRole('button', { name: /remove/i });
    this.changeRoleButtons = page.getByRole('button', { name: /change role/i });
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/team`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async getMemberRowCount(): Promise<number> {
    return await this.teamTableRows.count();
  }

  async searchMember(query: string): Promise<void> {
    await this.fill(this.searchInput, query);
  }

  async verifyTeamTabActive(): Promise<void> {
    await this.verifyElementVisible(this.teamTab);
  }

  async verifyTeamPageElements(): Promise<void> {
    await this.verifyElementVisible(this.teamHeading);
    await this.verifyElementVisible(this.addMemberButton);
    await this.verifyElementVisible(this.teamTable);
  }
}
