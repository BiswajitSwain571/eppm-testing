import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ReportsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly projectPickerButton: Locator;
  readonly refreshButton: Locator;
  readonly exportButton: Locator;
  readonly projectReportsTab: Locator;
  readonly standardReportsTab: Locator;
  readonly classicReportsTab: Locator;
  readonly instructionText: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.projectPickerButton = page.locator('button', { hasText: 'Select a project…' });
    this.refreshButton = page.locator('button', { hasText: 'Refresh' });
    this.exportButton = page.locator('button', { hasText: 'Export' });
    this.projectReportsTab = page.locator('button:has-text("Project Reports")');
    this.standardReportsTab = page.locator('button:has-text("Standard Reports")');
    this.classicReportsTab = page.locator('button:has-text("Classic Reports")');
    this.instructionText = page.locator('p:has-text("Use the project picker")');
  }

  async navigateToReports(): Promise<void> {
    await this.goto('/reports');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Project & programme reports');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Single-canvas executive view');
  }

  async verifyProjectPickerVisible(): Promise<void> {
    await this.verifyElementVisible(this.projectPickerButton);
  }

  async verifyActionButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.refreshButton);
    await this.verifyElementVisible(this.exportButton);
  }

  async verifyReportTabsVisible(): Promise<void> {
    await this.verifyElementVisible(this.projectReportsTab);
    await this.verifyElementVisible(this.standardReportsTab);
    await this.verifyElementVisible(this.classicReportsTab);
  }

  async verifyInstructionTextVisible(): Promise<void> {
    await this.verifyElementVisible(this.instructionText);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyProjectPickerVisible();
    await this.verifyActionButtonsVisible();
    await this.verifyReportTabsVisible();
    await this.verifyInstructionTextVisible();
  }

  async clickProjectReportsTab(): Promise<void> {
    await this.click(this.projectReportsTab);
    await this.page.waitForTimeout(500);
  }

  async clickStandardReportsTab(): Promise<void> {
    await this.click(this.standardReportsTab);
    await this.page.waitForTimeout(500);
  }

  async clickClassicReportsTab(): Promise<void> {
    await this.click(this.classicReportsTab);
    await this.page.waitForTimeout(500);
  }
}
