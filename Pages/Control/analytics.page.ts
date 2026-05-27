import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class AnalyticsPage extends BasePage {
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly chatInput: Locator;
  readonly sendButton: Locator;
  readonly suggestedQueries: Locator;
  readonly costOverrunQuery: Locator;
  readonly delayedProjectsQuery: Locator;
  readonly scheduleSummaryQuery: Locator;
  readonly topRisksQuery: Locator;
  readonly resourcesQuery: Locator;

  constructor(page: Page) {
    super(page);
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('p').first();
    this.chatInput = page.locator('input[placeholder="Ask me about your projects..."]');
    this.sendButton = page.locator('button', { hasText: 'Send' });
    this.suggestedQueries = page.locator('button:has-text("What is the cost overrun risk?"), button:has-text("Which projects are delayed?")');
    this.costOverrunQuery = page.locator('button', { hasText: 'What is the cost overrun risk?' }).first();
    this.delayedProjectsQuery = page.locator('button', { hasText: 'Which projects are delayed?' }).first();
    this.scheduleSummaryQuery = page.locator('button', { hasText: 'Show schedule summary' }).first();
    this.topRisksQuery = page.locator('button', { hasText: 'What are the top risks?' }).first();
    this.resourcesQuery = page.locator('button', { hasText: 'How are resources allocated?' }).first();
  }

  async navigateToAnalytics(): Promise<void> {
    await this.goto('/analytics');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Analytics Assistant');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Ask natural language questions about your projects');
  }

  async verifyChatInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.chatInput);
  }

  async verifySendButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.sendButton);
  }

  async verifySuggestedQueriesVisible(): Promise<void> {
    await this.verifyElementVisible(this.costOverrunQuery);
    await this.verifyElementVisible(this.delayedProjectsQuery);
    await this.verifyElementVisible(this.scheduleSummaryQuery);
    await this.verifyElementVisible(this.topRisksQuery);
    await this.verifyElementVisible(this.resourcesQuery);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyChatInputVisible();
    await this.verifySendButtonVisible();
    await this.verifySuggestedQueriesVisible();
  }

  async typeQuery(query: string): Promise<void> {
    await this.fill(this.chatInput, query);
  }

  async clickSuggestedQuery(queryButton: Locator): Promise<void> {
    await this.click(queryButton);
    await this.page.waitForTimeout(1000);
  }
}
