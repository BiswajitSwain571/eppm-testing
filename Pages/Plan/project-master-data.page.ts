import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectMasterDataPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly masterDataTab: Locator;
  readonly masterDataDropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.masterDataTab = page.locator('button:has-text("Master data")');
    this.masterDataDropdown = page.locator('button:has-text("Master data") + *, [class*="dropdown"]').first();
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.click(this.masterDataTab);
    await this.page.waitForTimeout(500);
  }

  async verifyMasterDataTabVisible(): Promise<void> {
    await this.verifyElementVisible(this.masterDataTab);
  }

  async clickMasterDataTab(): Promise<void> {
    await this.click(this.masterDataTab);
    await this.page.waitForTimeout(500);
  }
}
