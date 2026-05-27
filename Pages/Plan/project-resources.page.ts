import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectResourcesPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly resourcesTab: Locator;
  readonly resourcePoolHeading: Locator;
  readonly openResourcesLink: Locator;
  readonly addResourceButton: Locator;
  readonly resourcesTable: Locator;
  readonly resourcesTableRows: Locator;
  readonly noResourcesMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.resourcesTab = page.locator('button:has-text("Resources")').first();
    this.resourcePoolHeading = page.locator('h2:has-text("Project Resource Pool"), h3:has-text("Project Resource Pool")');
    this.openResourcesLink = page.locator('a:has-text("Open Resources")');
    this.addResourceButton = page.locator('button:has-text("Add Resource"), button:has-text("+ Resource")');
    this.resourcesTable = page.locator('table');
    this.resourcesTableRows = page.locator('table tbody tr');
    this.noResourcesMessage = page.locator('div:has-text("No Resources in Pool"), p:has-text("No Resources in Pool")');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=resources`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyResourcesTabActive(): Promise<void> {
    await this.verifyElementVisible(this.resourcesTab);
  }

  async verifyResourcePoolHeading(): Promise<void> {
    await this.verifyElementVisible(this.resourcePoolHeading);
  }

  async isResourcePoolEmpty(): Promise<boolean> {
    return await this.noResourcesMessage.isVisible();
  }

  async getResourceRowCount(): Promise<number> {
    return await this.resourcesTableRows.count();
  }
}
