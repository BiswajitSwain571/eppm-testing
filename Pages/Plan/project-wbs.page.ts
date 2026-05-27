import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectWbsPage extends BasePage {
  // ── Header
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Tab navigation
  readonly wbsTab: Locator;

  // ── Tip banner
  readonly tipBanner: Locator;

  // ── Toolbar
  readonly applyTemplateButton: Locator;
  readonly generateWithAiButton: Locator;
  readonly addWbsNodeButton: Locator;

  // ── WBS tree
  readonly wbsHeading: Locator;
  readonly wbsTree: Locator;
  readonly editNodeButtons: Locator;
  readonly addChildNodeButtons: Locator;
  readonly deleteNodeButtons: Locator;

  // ── Add WBS Node inline form
  readonly addNodeFormLabel: Locator;
  readonly addNodeCodeInput: Locator;
  readonly addNodeNameInput: Locator;
  readonly addNodeCreateButton: Locator;
  readonly addNodeCancelButton: Locator;

  // ── Edit WBS Node inline form
  readonly editNodeFormLabel: Locator;
  readonly editNodeNameInput: Locator;
  readonly editNodeCostAccountSelect: Locator;
  readonly editNodeSaveButton: Locator;
  readonly editNodeCancelButton: Locator;

  // ── Generate WBS with AI dialog
  readonly generateWbsAiDialog: Locator;
  readonly generateWbsAiHeading: Locator;
  readonly generateWbsAiCloseButton: Locator;
  readonly fromScratchButton: Locator;
  readonly fromDocumentButton: Locator;
  readonly wbsProjectTypeSelect: Locator;
  readonly wbsDescriptionTextarea: Locator;
  readonly wbsAdditionalContextTextarea: Locator;
  readonly wbsTargetDepthSelect: Locator;
  readonly cancelWbsAiButton: Locator;
  readonly generateWbsButton: Locator;
  readonly generateFromDocumentWbsButton: Locator;
  readonly wbsDocumentUploadInput: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.projectName = page.locator('h1').first();
    this.projectCode = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Tab navigation
    this.wbsTab = page.getByRole('button', { name: 'WBS', exact: true });

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Work Breakdown Structure/ }).first();

    // Toolbar
    this.applyTemplateButton = page.getByRole('button', { name: 'Apply Template' });
    this.generateWithAiButton = page.getByRole('button', { name: 'Generate with AI' });
    this.addWbsNodeButton = page.getByRole('button', { name: 'Add WBS Node' });

    // WBS tree
    this.wbsHeading = page.getByRole('heading', { name: 'Work Breakdown Structure', level: 2 });
    this.wbsTree = page.locator('div').filter({ hasText: /Work Breakdown Structure/ }).last();
    this.editNodeButtons = page.getByRole('button', { name: 'Edit node' });
    this.addChildNodeButtons = page.getByRole('button', { name: 'Add child node' });
    this.deleteNodeButtons = page.getByRole('button', { name: 'Delete node' });

    // Add WBS Node inline form (visible after clicking "Add WBS Node")
    this.addNodeFormLabel = page.locator('div').filter({ hasText: 'Adding top-level WBS node' }).first();
    this.addNodeCodeInput = page.getByRole('textbox', { name: 'Code (e.g., PHASE-1)' });
    this.addNodeNameInput = page.getByRole('textbox', { name: 'Name (e.g., Design Phase)' });
    this.addNodeCreateButton = page.getByRole('button', { name: 'Create' });
    this.addNodeCancelButton = page.getByRole('button', { name: 'Cancel' });

    // Edit WBS Node inline form (visible after clicking "Edit node" on a WBS node)
    this.editNodeFormLabel = page.locator('div').filter({ hasText: 'Edit WBS Node' }).first();
    this.editNodeNameInput = page.getByText('Edit WBS Node').locator('xpath=..').getByRole('textbox');
    this.editNodeCostAccountSelect = page.getByText('Edit WBS Node').locator('xpath=..').getByRole('combobox');
    this.editNodeSaveButton = page.getByRole('button', { name: 'Save' });
    this.editNodeCancelButton = page.getByRole('button', { name: 'Cancel' });

    // Generate WBS with AI dialog
    this.generateWbsAiDialog = page.getByRole('dialog', { name: 'Generate WBS with AI' });
    this.generateWbsAiHeading = this.generateWbsAiDialog.getByRole('heading', { name: 'Generate WBS with AI' });
    this.generateWbsAiCloseButton = this.generateWbsAiDialog.getByRole('button', { name: 'Close' });
    this.fromScratchButton = this.generateWbsAiDialog.getByRole('button', { name: 'From scratch' });
    this.fromDocumentButton = this.generateWbsAiDialog.getByRole('button', { name: 'From document' });
    this.wbsProjectTypeSelect = this.generateWbsAiDialog.getByText('Project Type').locator('xpath=..').getByRole('combobox');
    this.wbsDescriptionTextarea = this.generateWbsAiDialog.getByText('Description').locator('xpath=..').getByRole('textbox');
    this.wbsAdditionalContextTextarea = this.generateWbsAiDialog.getByText('Additional context').locator('xpath=..').getByRole('textbox');
    this.wbsTargetDepthSelect = this.generateWbsAiDialog.getByText('Target Depth').locator('xpath=..').getByRole('combobox');
    this.cancelWbsAiButton = this.generateWbsAiDialog.getByRole('button', { name: 'Cancel' });
    this.generateWbsButton = this.generateWbsAiDialog.getByRole('button', { name: 'Generate', exact: true });
    this.generateFromDocumentWbsButton = this.generateWbsAiDialog.getByRole('button', { name: 'Generate from document' });
    this.wbsDocumentUploadInput = this.generateWbsAiDialog.locator('input[type="file"]');
  }

  // ── Navigation

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=wbs`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  // ── Toolbar actions

  async clickApplyTemplate(): Promise<void> {
    await this.click(this.applyTemplateButton);
  }

  async clickGenerateWithAi(): Promise<void> {
    await this.click(this.generateWithAiButton);
  }

  async clickAddWbsNode(): Promise<void> {
    await this.click(this.addWbsNodeButton);
  }

  // ── Add WBS Node form actions

  async fillAddWbsNodeForm(code: string, name: string): Promise<void> {
    await this.fill(this.addNodeCodeInput, code);
    await this.fill(this.addNodeNameInput, name);
  }

  async submitAddWbsNodeForm(): Promise<void> {
    await this.click(this.addNodeCreateButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelAddWbsNodeForm(): Promise<void> {
    await this.click(this.addNodeCancelButton);
  }

  async createWbsNode(code: string, name: string): Promise<void> {
    await this.clickAddWbsNode();
    await this.fillAddWbsNodeForm(code, name);
    await this.submitAddWbsNodeForm();
  }

  // ── Edit WBS Node form actions

  async clickEditNodeByIndex(index: number = 0): Promise<void> {
    await this.editNodeButtons.nth(index).click();
  }

  async editWbsNode(index: number, name: string, costAccount?: string): Promise<void> {
    await this.clickEditNodeByIndex(index);
    await this.editNodeNameInput.clear();
    await this.fill(this.editNodeNameInput, name);
    if (costAccount) {
      await this.selectOption(this.editNodeCostAccountSelect, costAccount);
    }
    await this.click(this.editNodeSaveButton);
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async cancelEditWbsNode(): Promise<void> {
    await this.click(this.editNodeCancelButton);
  }

  // ── Node tree actions

  async clickAddChildNodeByIndex(index: number = 0): Promise<void> {
    await this.addChildNodeButtons.nth(index).click();
  }

  async clickDeleteNodeByIndex(index: number = 0): Promise<void> {
    await this.deleteNodeButtons.nth(index).click();
  }

  // ── Queries

  async getWbsNodeCount(): Promise<number> {
    return await this.editNodeButtons.count();
  }

  // ── Verifications

  async verifyWbsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.wbsTab);
  }

  async verifyWbsElements(): Promise<void> {
    await this.verifyElementVisible(this.applyTemplateButton);
    await this.verifyElementVisible(this.generateWithAiButton);
    await this.verifyElementVisible(this.addWbsNodeButton);
    await this.verifyElementVisible(this.wbsHeading);
  }

  // ── Generate WBS with AI dialog actions

  async openGenerateWbsAiDialog(): Promise<void> {
    await this.click(this.generateWithAiButton);
    await this.generateWbsAiDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async clickFromScratch(): Promise<void> {
    await this.click(this.fromScratchButton);
  }

  async clickFromDocument(): Promise<void> {
    await this.click(this.fromDocumentButton);
  }

  async cancelGenerateWbsAiDialog(): Promise<void> {
    await this.click(this.cancelWbsAiButton);
    await this.generateWbsAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async closeGenerateWbsAiDialog(): Promise<void> {
    await this.click(this.generateWbsAiCloseButton);
    await this.generateWbsAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async verifyGenerateWbsAiDialogOpen(): Promise<void> {
    await this.verifyElementVisible(this.generateWbsAiDialog);
    await this.verifyElementVisible(this.generateWbsAiHeading);
    await this.verifyElementVisible(this.fromScratchButton);
    await this.verifyElementVisible(this.fromDocumentButton);
  }

  async verifyFromScratchModeElements(): Promise<void> {
    await this.verifyElementVisible(this.wbsProjectTypeSelect);
    await this.verifyElementVisible(this.wbsDescriptionTextarea);
    await this.verifyElementVisible(this.wbsAdditionalContextTextarea);
    await this.verifyElementVisible(this.wbsTargetDepthSelect);
    await this.verifyElementVisible(this.cancelWbsAiButton);
    await this.verifyElementVisible(this.generateWbsButton);
  }
}
