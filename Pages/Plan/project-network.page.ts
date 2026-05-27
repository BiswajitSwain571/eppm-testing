import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectNetworkPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly networkTab: Locator;
  readonly networkDiagram: Locator;
  readonly noActivitiesMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.networkTab = page.locator('button:has-text("Network")');
    this.networkDiagram = page.locator('[class*="network"], canvas, svg').first();
    this.noActivitiesMessage = page.locator('div:has-text("No activities"), p:has-text("No activities")');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=network`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyNetworkTabActive(): Promise<void> {
    await this.verifyElementVisible(this.networkTab);
  }

  async isNetworkEmpty(): Promise<boolean> {
    return await this.noActivitiesMessage.isVisible();
  }
}
