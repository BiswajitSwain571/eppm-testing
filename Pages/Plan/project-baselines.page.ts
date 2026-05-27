import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectBaselinesPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly baselinesTab: Locator;
  readonly createBaselineButton: Locator;
  readonly noBaselinesMessage: Locator;
  readonly baselinesTable: Locator;
  readonly baselinesTableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.baselinesTab = page.locator('button:has-text("Baselines")');
    this.createBaselineButton = page.locator('button:has-text("Create Baseline"), button:has-text("New Baseline"), button:has-text("+ Baseline")');
    this.noBaselinesMessage = page.locator('div:has-text("No baselines"), p:has-text("No baselines")');
    this.baselinesTable = page.locator('table');
    this.baselinesTableRows = page.locator('table tbody tr');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=baselines`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyBaselinesTabActive(): Promise<void> {
    await this.verifyElementVisible(this.baselinesTab);
  }

  async isBaselinesEmpty(): Promise<boolean> {
    return await this.noBaselinesMessage.isVisible();
  }

  async getBaselineRowCount(): Promise<number> {
    return await this.baselinesTableRows.count();
  }
}
