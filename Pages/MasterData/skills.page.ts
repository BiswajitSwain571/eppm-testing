import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class SkillsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly addSkillButton: Locator;
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();
    this.addSkillButton = page.locator('button', { hasText: 'Add Skill' });
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
  }

  async navigateToSkills(): Promise<void> {
    await this.goto('/admin/skills');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Skills');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'One source of skill options used by both the Primary Skills and Secondary Skills pickers');
  }

  async verifyAddSkillButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.addSkillButton);
  }

  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(): Promise<void> {
    const expected = ['Code', 'Name', 'Description', 'Sort', 'Active'];
    for (const header of expected) {
      await this.verifyElementVisible(this.tableHeaders.filter({ hasText: header }));
    }
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyAddSkillButtonVisible();
    await this.verifyTableVisible();
    await this.verifyTableHeaders();
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }
}
