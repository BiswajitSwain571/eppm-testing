import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectRisksPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly risksTab: Locator;
  readonly riskRegisterHeading: Locator;
  readonly addFromLibraryButton: Locator;
  readonly newRiskButton: Locator;
  readonly aiInsightsPanel: Locator;
  readonly totalRisksBadge: Locator;
  readonly openRisksBadge: Locator;
  readonly closedRisksBadge: Locator;
  readonly totalExposureCostBadge: Locator;
  readonly crimsonRatingCard: Locator;
  readonly redRatingCard: Locator;
  readonly amberRatingCard: Locator;
  readonly greenRatingCard: Locator;
  readonly opportunityCard: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.risksTab = page.locator('button:has-text("Risks")');
    this.riskRegisterHeading = page.locator('h2:has-text("Risk Register"), h3:has-text("Risk Register")');
    this.addFromLibraryButton = page.locator('button:has-text("Add from Library")');
    this.newRiskButton = page.locator('button:has-text("New Risk"), button:has-text("+ New Risk")');
    this.aiInsightsPanel = page.locator('div:has-text("AI Insights")').first();
    this.totalRisksBadge = page.locator('div:has-text("Total Risks"), span:has-text("Total Risks")').first();
    this.openRisksBadge = page.locator('div:has-text("Open Risks"), span:has-text("Open Risks")').first();
    this.closedRisksBadge = page.locator('div:has-text("Closed Risks"), span:has-text("Closed Risks")').first();
    this.totalExposureCostBadge = page.locator('div:has-text("Total Exposure Cost"), span:has-text("Total Exposure Cost")').first();
    this.crimsonRatingCard = page.locator('div:has-text("CRIMSON")').first();
    this.redRatingCard = page.locator('div:has-text("RED")').first();
    this.amberRatingCard = page.locator('div:has-text("AMBER")').first();
    this.greenRatingCard = page.locator('div:has-text("GREEN")').first();
    this.opportunityCard = page.locator('div:has-text("OPPORTUNITY")').first();
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/risks`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyRisksTabActive(): Promise<void> {
    await this.verifyElementVisible(this.risksTab);
  }

  async verifyRiskRegisterElements(): Promise<void> {
    await this.verifyElementVisible(this.riskRegisterHeading);
    await this.verifyElementVisible(this.addFromLibraryButton);
    await this.verifyElementVisible(this.newRiskButton);
    await this.verifyElementVisible(this.aiInsightsPanel);
    await this.verifyElementVisible(this.totalRisksBadge);
    await this.verifyElementVisible(this.openRisksBadge);
    await this.verifyElementVisible(this.closedRisksBadge);
    await this.verifyElementVisible(this.totalExposureCostBadge);
  }

  async verifyRiskRatingCategories(): Promise<void> {
    await this.verifyElementVisible(this.crimsonRatingCard);
    await this.verifyElementVisible(this.redRatingCard);
    await this.verifyElementVisible(this.amberRatingCard);
    await this.verifyElementVisible(this.greenRatingCard);
    await this.verifyElementVisible(this.opportunityCard);
  }
}
