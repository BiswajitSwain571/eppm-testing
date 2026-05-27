import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectGisPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly gisTab: Locator;
  readonly mapContainer: Locator;
  readonly zoomInButton: Locator;
  readonly zoomOutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.gisTab = page.locator('button:has-text("GIS")');
    this.mapContainer = page.locator('[class*="map"], [class*="gis"], canvas').first();
    this.zoomInButton = page.locator('button[aria-label*="zoom in"], button:has-text("+"), [class*="zoom-in"]').first();
    this.zoomOutButton = page.locator('button[aria-label*="zoom out"], [class*="zoom-out"]').first();
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/gis-viewer`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyGisTabActive(): Promise<void> {
    await this.verifyElementVisible(this.gisTab);
  }
}
