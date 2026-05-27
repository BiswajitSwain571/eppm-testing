import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectDocumentsPage extends BasePage {
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly documentsTab: Locator;
  readonly foldersHeading: Locator;
  readonly uploadButton: Locator;
  readonly newFolderButton: Locator;
  readonly documentsList: Locator;

  constructor(page: Page) {
    super(page);
    this.projectName = page.locator('h1');
    this.projectCode = page.locator('h1 + p');
    this.documentsTab = page.locator('button:has-text("Documents")');
    this.foldersHeading = page.locator('h2:has-text("Folders"), h3:has-text("Folders")');
    this.uploadButton = page.locator('button:has-text("Upload"), button:has-text("Upload File")');
    this.newFolderButton = page.locator('button:has-text("New Folder"), button:has-text("+ Folder")');
    this.documentsList = page.locator('[class*="documents"], [class*="files"], ul, [role="list"]').first();
  }

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}/documents`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  async verifyDocumentsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.documentsTab);
  }

  async verifyFoldersHeading(): Promise<void> {
    await this.verifyElementVisible(this.foldersHeading);
  }
}
