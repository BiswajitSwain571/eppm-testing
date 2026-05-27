import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectOverviewPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly overviewTab: Locator;
  readonly projectCodeCard: Locator;
  readonly statusBadge: Locator;
  readonly activateProjectButton: Locator;
  readonly editButton: Locator;
  readonly descriptionSection: Locator;
  readonly plannedStartDate: Locator;
  readonly plannedFinishDate: Locator;
  readonly priorityCard: Locator;
  readonly dataDateCard: Locator;
  readonly saveButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.overviewTab = page.locator('button:has-text("Overview")');
    this.projectCodeCard = page.locator('div', { hasText: 'Code' }).filter({ has: page.locator('div') }).first();
    this.statusBadge = page.locator('div', { hasText: 'Status' }).first();
    this.activateProjectButton = page.locator('button:has-text("Activate Project")');
    this.editButton = page.locator('button:has-text("Edit")').first();
    this.descriptionSection = page.locator('div', { hasText: 'Description' }).first();
    this.plannedStartDate = page.locator('div', { hasText: 'Planned Start Date' }).first();
    this.plannedFinishDate = page.locator('div', { hasText: 'Planned Finish Date' }).first();
    this.priorityCard = page.locator('div', { hasText: 'Priority' }).first();
    this.dataDateCard = page.locator('div', { hasText: 'Data Date' }).first();
    this.saveButton = page.locator('button:has-text("Save")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async clickEditButton(): Promise<void> {
    await this.click(this.editButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickSave(): Promise<void> {
    await this.click(this.saveButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async clickCancel(): Promise<void> {
    await this.click(this.cancelButton);
  }

  async verifyProjectName(name: string): Promise<void> {
    await this.verifyElementVisible(this.projectName);
    await this.verifyText(this.projectName, name);
  }

  async verifyOverviewTabActive(): Promise<void> {
    await this.verifyElementVisible(this.overviewTab);
  }

  async verifyOverviewElements(): Promise<void> {
    await this.verifyElementVisible(this.projectName);
    await this.verifyElementVisible(this.editButton);
    await this.verifyElementVisible(this.plannedStartDate);
    await this.verifyElementVisible(this.plannedFinishDate);
    await this.verifyElementVisible(this.priorityCard);
  }
}
