import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectGanttPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly ganttTab: Locator;
  readonly ganttChart: Locator;
  readonly noActivitiesMessage: Locator;
  readonly zoomInButton: Locator;
  readonly zoomOutButton: Locator;
  readonly todayButton: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.ganttTab = page.locator('button:has-text("Gantt")');
    this.ganttChart = page.locator('[class*="gantt"], canvas, svg').first();
    this.noActivitiesMessage = page.locator('div:has-text("No activities"), p:has-text("No activities")');
    this.zoomInButton = page.locator('button[aria-label*="zoom in"], button:has-text("Zoom In")');
    this.zoomOutButton = page.locator('button[aria-label*="zoom out"], button:has-text("Zoom Out")');
    this.todayButton = page.locator('button:has-text("Today")');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=gantt`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyGanttTabActive(): Promise<void> {
    await this.verifyElementVisible(this.ganttTab);
  }

  async isGanttEmpty(): Promise<boolean> {
    return await this.noActivitiesMessage.isVisible();
  }
}
