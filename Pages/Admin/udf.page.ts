import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class UDFPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly newFieldButton: Locator;
  readonly activityFilterButton: Locator;
  readonly resourceAssignmentFilterButton: Locator;
  readonly wbsFilterButton: Locator;
  readonly projectFilterButton: Locator;
  readonly globalScopeButton: Locator;
  readonly perProjectScopeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.newFieldButton = page.locator('button', { hasText: 'New Field' });
    this.activityFilterButton = page.locator('button', { hasText: 'Activity' });
    this.resourceAssignmentFilterButton = page.locator('button', { hasText: 'Resource Assignment' });
    this.wbsFilterButton = page.locator('button', { hasText: 'WBS' });
    this.projectFilterButton = page.locator('button', { hasText: 'Project' });
    this.globalScopeButton = page.locator('button', { hasText: 'Global (org-wide)' });
    this.perProjectScopeButton = page.locator('button', { hasText: 'Per-project' });
  }

  async navigateToUDF(): Promise<void> {
    await this.goto('/admin/udf');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'User Defined Fields');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Define custom fields for activities');
  }

  async verifyNewFieldButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.newFieldButton);
  }

  async verifyEntityFilterButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.activityFilterButton);
    await this.verifyElementVisible(this.resourceAssignmentFilterButton);
    await this.verifyElementVisible(this.wbsFilterButton);
    await this.verifyElementVisible(this.projectFilterButton);
  }

  async verifyScopeButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.globalScopeButton);
    await this.verifyElementVisible(this.perProjectScopeButton);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyNewFieldButtonVisible();
    await this.verifyEntityFilterButtonsVisible();
    await this.verifyScopeButtonsVisible();
  }

  async clickNewField(): Promise<void> {
    await this.click(this.newFieldButton);
    await this.page.waitForTimeout(500);
  }
}
