import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class ProjectWbsPage extends BasePage {
  // ── Project header ─────────────────────────────────────────────────────────
  readonly projectName: Locator;
  readonly projectCode: Locator;
  readonly openDashboardsButton: Locator;

  // ── Breadcrumbs ────────────────────────────────────────────────────────────
  readonly breadcrumbProjects: Locator;

  // ── Tab navigation ─────────────────────────────────────────────────────────
  readonly wbsTab: Locator;

  // ── Tip banner ─────────────────────────────────────────────────────────────
  readonly tipBanner: Locator;

  // ── View toggle (Tree / List) ──────────────────────────────────────────────
  readonly treeViewButton: Locator;
  readonly listViewButton: Locator;

  // ── Shared toolbar (visible in both views) ─────────────────────────────────
  readonly applyTemplateButton: Locator;
  readonly generateWithAiButton: Locator;
  readonly addWbsNodeButton: Locator;

  // ── Tree view ──────────────────────────────────────────────────────────────
  readonly wbsHeading: Locator;
  readonly editNodeButtons: Locator;
  readonly addChildNodeButtons: Locator;
  readonly deleteNodeButtons: Locator;

  // ── Add WBS Node inline form (top-level, from toolbar) ────────────────────
  readonly addNodeFormLabel: Locator;
  readonly addNodeCodeInput: Locator;
  readonly addNodeNameInput: Locator;
  readonly addNodeCreateButton: Locator;
  readonly addNodeCancelButton: Locator;

  // ── Add child node inline form ─────────────────────────────────────────────
  // Label says "Adding child under: <CODE> — <Name>"
  readonly addChildFormLabel: Locator;
  // Uses same code/name inputs (addNodeCodeInput / addNodeNameInput)

  // ── Edit WBS Node inline form ──────────────────────────────────────────────
  readonly editNodeFormLabel: Locator;
  readonly editNodeNameInput: Locator;
  readonly editNodeCostAccountSelect: Locator;
  readonly editNodeSaveButton: Locator;
  readonly editNodeCancelButton: Locator;

  // ── Apply Template modal ───────────────────────────────────────────────────
  readonly applyTemplateHeading: Locator;
  readonly applyTemplateInfoText: Locator;
  readonly templateBuildingButton: Locator;
  readonly templatePowerButton: Locator;
  readonly templateRoadButton: Locator;
  readonly cancelTemplateButton: Locator;

  // ── Generate WBS with AI dialog ────────────────────────────────────────────
  readonly fromDocumentUploadArea: Locator;
  readonly aiGeneratingText: Locator;
  readonly generateWbsAiDialog: Locator;
  readonly generateWbsAiHeading: Locator;
  readonly generateWbsAiCloseButton: Locator;
  readonly fromScratchButton: Locator;
  readonly fromDocumentButton: Locator;
  // From-scratch fields
  readonly wbsProjectTypeSelect: Locator;
  readonly wbsDescribeInput: Locator;
  readonly wbsAdditionalContextInput: Locator;
  readonly wbsTargetDepthSelect: Locator;
  readonly generateWbsButton: Locator;
  readonly cancelWbsAiButton: Locator;
  // From-document fields
  readonly wbsDocumentUploadInput: Locator;
  readonly wbsDocProjectTypeSelect: Locator;
  readonly wbsDocTargetDepthSelect: Locator;
  readonly generateFromDocumentWbsButton: Locator;

  // ── List view sub-toolbar ──────────────────────────────────────────────────
  readonly newPackageButton: Locator;
  readonly filterButton: Locator;
  readonly sortButton: Locator;
  readonly groupBySelect: Locator;
  readonly exportButton: Locator;

  // ── List view stats bar ────────────────────────────────────────────────────
  readonly listStatTotal: Locator;
  readonly listStatDone: Locator;
  readonly listStatInProgress: Locator;
  readonly listStatPlanned: Locator;
  readonly listStatAtRisk: Locator;
  readonly listStatDelayed: Locator;

  // ── List view table ────────────────────────────────────────────────────────
  readonly listTable: Locator;
  readonly listTableHeaders: Locator;
  readonly listTableRows: Locator;

  constructor(page: Page) {
    super(page);

    // Project header
    this.projectName         = page.locator('h1').first();
    this.projectCode         = page.locator('h1 + p').first();
    this.openDashboardsButton = page.getByRole('button', { name: 'Open dashboards' });

    // Breadcrumbs
    this.breadcrumbProjects = page
      .getByRole('navigation', { name: 'Breadcrumbs' })
      .getByRole('link', { name: 'Projects' });

    // Tab navigation
    this.wbsTab = page.getByRole('button', { name: 'WBS', exact: true });

    // Tip banner
    this.tipBanner = page.locator('div').filter({ hasText: /Tip · Work Breakdown Structure/ }).first();

    // View toggles
    this.treeViewButton = page.getByRole('button', { name: 'Tree', exact: true });
    this.listViewButton = page.getByRole('button', { name: 'List', exact: true });

    // Shared toolbar
    this.applyTemplateButton  = page.getByRole('button', { name: 'Apply Template' });
    this.generateWithAiButton = page.getByRole('button', { name: 'Generate with AI' });
    this.addWbsNodeButton     = page.getByRole('button', { name: 'Add WBS Node' });

    // Tree view
    this.wbsHeading         = page.getByRole('heading', { name: 'Work Breakdown Structure', level: 2 });
    this.editNodeButtons     = page.getByRole('button', { name: 'Edit node' });
    this.addChildNodeButtons = page.getByRole('button', { name: 'Add child node' });
    this.deleteNodeButtons   = page.getByRole('button', { name: 'Delete node' });

    // Add WBS Node inline form
    this.addNodeFormLabel    = page.locator('div').filter({ hasText: /^Adding top-level WBS node$/ }).first();
    this.addNodeCodeInput    = page.getByPlaceholder('Code (e.g., PHASE-1)');
    this.addNodeNameInput    = page.getByPlaceholder('Name (e.g., Design Phase)');
    this.addNodeCreateButton = page.getByRole('button', { name: 'Create' });
    this.addNodeCancelButton = page.getByRole('button', { name: 'Cancel' });

    // Add child node inline form label (same inputs as above)
    this.addChildFormLabel = page.locator('div').filter({ hasText: /^Adding child under:/ }).first();

    // Edit WBS Node inline form
    this.editNodeFormLabel        = page.locator('div').filter({ hasText: /^Edit WBS Node$/ }).first();
    this.editNodeNameInput        = page.locator('div').filter({ hasText: /^Edit WBS Node$/ }).first().locator('xpath=..').getByRole('textbox');
    this.editNodeCostAccountSelect = page.locator('div').filter({ hasText: /^Edit WBS Node$/ }).first().locator('xpath=..').getByRole('combobox');
    this.editNodeSaveButton       = page.getByRole('button', { name: 'Save' });
    this.editNodeCancelButton     = page.getByRole('button', { name: 'Cancel' });

    // Apply Template modal
    this.applyTemplateHeading   = page.getByRole('heading', { name: 'Select a WBS Template to Apply', level: 3 });
    this.applyTemplateInfoText  = page.locator('p').filter({ hasText: /This will create WBS nodes from the template structure/ }).first();
    this.templateBuildingButton = page.getByRole('button', { name: /Building Construction Project/ });
    this.templatePowerButton    = page.getByRole('button', { name: /Power Infrastructure Project/ });
    this.templateRoadButton     = page.getByRole('button', { name: /Road Infrastructure Project/ });
    this.cancelTemplateButton   = page.getByRole('button', { name: 'Cancel' });

    // Generate WBS with AI dialog
    this.generateWbsAiDialog = page.locator('[role="dialog"]').filter({
      has: page.getByRole('heading', { name: 'Generate WBS with AI' }),
    });
    this.fromDocumentUploadArea = this.generateWbsAiDialog
      .locator('p')
      .filter({ hasText: /Drop a file here or click to browse/ })
      .first();
    this.aiGeneratingText = this.generateWbsAiDialog
      .locator('p')
      .filter({ hasText: /Designing WBS structure|Analyzing document/i })
      .first();
    this.generateWbsAiHeading        = this.generateWbsAiDialog.getByRole('heading', { name: 'Generate WBS with AI' });
    this.generateWbsAiCloseButton    = this.generateWbsAiDialog.getByRole('button', { name: 'Close' });
    this.fromScratchButton           = this.generateWbsAiDialog.getByRole('button', { name: 'From scratch', exact: true });
    this.fromDocumentButton          = this.generateWbsAiDialog.getByRole('button', { name: 'From document', exact: true });
    this.wbsProjectTypeSelect        = this.generateWbsAiDialog.getByRole('combobox').first();
    this.wbsDescribeInput            = this.generateWbsAiDialog.getByRole('textbox').first();
    this.wbsAdditionalContextInput   = this.generateWbsAiDialog.getByRole('textbox').last();
    this.wbsTargetDepthSelect        = this.generateWbsAiDialog.getByRole('combobox').last();
    this.generateWbsButton           = this.generateWbsAiDialog.getByRole('button', { name: 'Generate', exact: true });
    this.cancelWbsAiButton           = this.generateWbsAiDialog.getByRole('button', { name: 'Cancel' });
    this.wbsDocumentUploadInput      = this.generateWbsAiDialog.locator('input[type="file"]');
    this.wbsDocProjectTypeSelect     = this.generateWbsAiDialog.getByRole('combobox').first();
    this.wbsDocTargetDepthSelect     = this.generateWbsAiDialog.getByRole('combobox').last();
    this.generateFromDocumentWbsButton = this.generateWbsAiDialog.getByRole('button', { name: 'Generate from document', exact: true });

    // List view sub-toolbar
    this.newPackageButton = page.getByRole('button', { name: 'New Package' });
    this.filterButton     = page.getByRole('button', { name: 'Filter' });
    this.sortButton       = page.getByRole('button', { name: 'Sort' });
    this.groupBySelect    = page.getByRole('combobox').filter({ hasText: /none|Phase|Parent WBS|Contractor/ });
    this.exportButton     = page.getByRole('button', { name: 'Export' });

    // List view stats bar — use '*' because stat items may be span, not div
    this.listStatTotal      = page.locator('*').filter({ hasText: /^TOTAL:/ }).first();
    this.listStatDone       = page.locator('*').filter({ hasText: /^DONE:/ }).first();
    this.listStatInProgress = page.locator('*').filter({ hasText: /^IN PROGRESS:/ }).first();
    this.listStatPlanned    = page.locator('*').filter({ hasText: /^PLANNED:/ }).first();
    this.listStatAtRisk     = page.locator('*').filter({ hasText: /^AT RISK:/ }).first();
    this.listStatDelayed    = page.locator('*').filter({ hasText: /^DELAYED:/ }).first();

    // List view table
    this.listTable        = page.getByRole('table');
    this.listTableHeaders = page.locator('table thead th');
    this.listTableRows    = page.locator('table tbody tr');
  }

  // ── Navigation ─────────────────────────────────────────────────────────────

  async navigateTo(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=wbs`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.wbsHeading.waitFor({ state: 'visible', timeout: 15000 });
  }

  async navigateToListView(projectId: string): Promise<void> {
    await this.goto(`/projects/${projectId}?tab=wbs&view=list`);
    await this.page.waitForLoadState('load', { timeout: 30000 });
    await this.listTable.waitFor({ state: 'visible', timeout: 15000 });
  }

  // ── View switching ─────────────────────────────────────────────────────────

  async switchToTreeView(): Promise<void> {
    await this.treeViewButton.dispatchEvent('click');
    await this.wbsHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async switchToListView(): Promise<void> {
    await this.listViewButton.dispatchEvent('click');
    await this.listTable.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyTreeViewActive(): Promise<void> {
    await expect(this.treeViewButton).toHaveAttribute('aria-pressed', 'true');
  }

  async verifyListViewActive(): Promise<void> {
    await expect(this.listViewButton).toHaveAttribute('aria-pressed', 'true');
  }

  // ── Page element verifications ─────────────────────────────────────────────

  async verifyPageHeader(projectName: string, projectCode: string): Promise<void> {
    await expect(this.projectName).toContainText(projectName);
    await expect(this.projectCode).toContainText(projectCode);
  }

  async verifyTipBanner(): Promise<void> {
    await this.verifyElementVisible(this.tipBanner);
  }

  async verifyWbsTabActive(): Promise<void> {
    await this.verifyElementVisible(this.wbsTab);
  }

  async verifySharedToolbar(): Promise<void> {
    await this.verifyElementVisible(this.applyTemplateButton);
    await this.verifyElementVisible(this.generateWithAiButton);
    await this.verifyElementVisible(this.addWbsNodeButton);
  }

  async verifyTreeViewElements(): Promise<void> {
    await this.verifyElementVisible(this.wbsHeading);
    await this.verifySharedToolbar();
  }

  async verifyListViewElements(): Promise<void> {
    await this.verifyElementVisible(this.listTable);
    await this.verifyElementVisible(this.newPackageButton);
  }

  async verifyListTableHeaders(expectedHeaders: string[]): Promise<void> {
    for (const header of expectedHeaders) {
      await this.verifyElementVisible(
        this.page.getByRole('columnheader', { name: header, exact: true }),
      );
    }
  }

  // ── Tree node helpers ──────────────────────────────────────────────────────

  getTreeNodeByCode(code: string): Locator {
    // cursor-pointer class is only on leaf node rows, not on outer containers
    return this.page
      .locator('[class*="cursor-pointer"]')
      .filter({ has: this.page.getByText(code, { exact: true }) })
      .first();
  }

  async verifyNodeExistsInTree(code: string): Promise<void> {
    await expect(this.getTreeNodeByCode(code)).toBeVisible({ timeout: 10000 });
  }

  async verifyNodeNotExistsInTree(code: string): Promise<void> {
    await expect(this.getTreeNodeByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  async getWbsNodeCount(): Promise<number> {
    return await this.editNodeButtons.count();
  }

  // ── Add WBS Node (top-level) ───────────────────────────────────────────────

  async clickAddWbsNode(): Promise<void> {
    await this.addWbsNodeButton.dispatchEvent('click');
    await this.addNodeFormLabel.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddNodeFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.addNodeFormLabel);
    await this.verifyElementVisible(this.addNodeCodeInput);
    await this.verifyElementVisible(this.addNodeNameInput);
    await this.verifyElementVisible(this.addNodeCreateButton);
  }

  async fillAddNodeForm(code: string, name: string): Promise<void> {
    await this.fill(this.addNodeCodeInput, code);
    await this.fill(this.addNodeNameInput, name);
  }

  async submitAddNodeForm(): Promise<void> {
    await this.addNodeCreateButton.dispatchEvent('click');
    await expect(this.addNodeFormLabel).not.toBeVisible({ timeout: 10000 });
  }

  async cancelAddNodeForm(): Promise<void> {
    await this.addNodeCancelButton.dispatchEvent('click');
    await expect(this.addNodeFormLabel).not.toBeVisible({ timeout: 5000 });
  }

  async createWbsNode(code: string, name: string): Promise<void> {
    await this.clickAddWbsNode();
    await this.fillAddNodeForm(code, name);
    await this.submitAddNodeForm();
  }

  // ── Add child node ─────────────────────────────────────────────────────────

  async clickAddChildNodeByCode(code: string): Promise<void> {
    await this.getTreeNodeByCode(code)
      .getByRole('button', { name: 'Add child node' })
      .dispatchEvent('click');
    await this.addChildFormLabel.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyAddChildFormVisible(parentCode: string): Promise<void> {
    await expect(this.addChildFormLabel).toContainText(parentCode);
    await this.verifyElementVisible(this.addNodeCodeInput);
    await this.verifyElementVisible(this.addNodeNameInput);
  }

  async submitAddChildForm(): Promise<void> {
    await this.addNodeCreateButton.dispatchEvent('click');
    await expect(this.addChildFormLabel).not.toBeVisible({ timeout: 10000 });
  }

  async cancelAddChildForm(): Promise<void> {
    await this.addNodeCancelButton.dispatchEvent('click');
    await expect(this.addChildFormLabel).not.toBeVisible({ timeout: 5000 });
  }

  async createChildNode(parentCode: string, code: string, name: string): Promise<void> {
    await this.clickAddChildNodeByCode(parentCode);
    await this.fillAddNodeForm(code, name);
    await this.submitAddChildForm();
  }

  // ── Edit node ──────────────────────────────────────────────────────────────

  async clickEditNodeByCode(code: string): Promise<void> {
    await this.getTreeNodeByCode(code)
      .getByRole('button', { name: 'Edit node' })
      .dispatchEvent('click');
    await this.editNodeFormLabel.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyEditNodeFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.editNodeFormLabel);
    await this.verifyElementVisible(this.editNodeNameInput);
    await this.verifyElementVisible(this.editNodeCostAccountSelect);
    await this.verifyElementVisible(this.editNodeSaveButton);
  }

  async fillEditNodeForm(name: string, costAccount?: string): Promise<void> {
    await this.editNodeNameInput.clear();
    await this.fill(this.editNodeNameInput, name);
    if (costAccount) {
      await this.selectOption(this.editNodeCostAccountSelect, costAccount);
    }
  }

  async saveEditNode(): Promise<void> {
    await this.editNodeSaveButton.dispatchEvent('click');
    await expect(this.editNodeFormLabel).not.toBeVisible({ timeout: 10000 });
  }

  async cancelEditNode(): Promise<void> {
    await this.editNodeCancelButton.dispatchEvent('click');
    await expect(this.editNodeFormLabel).not.toBeVisible({ timeout: 5000 });
  }

  async editWbsNodeByCode(code: string, newName: string, costAccount?: string): Promise<void> {
    await this.clickEditNodeByCode(code);
    await this.fillEditNodeForm(newName, costAccount);
    await this.saveEditNode();
  }

  async editWbsNode(index: number, name: string, costAccount?: string): Promise<void> {
    await this.clickEditNodeByIndex(index);
    await this.editNodeFormLabel.waitFor({ state: 'visible', timeout: 10000 });
    await this.editNodeNameInput.clear();
    await this.fill(this.editNodeNameInput, name);
    if (costAccount) {
      await this.selectOption(this.editNodeCostAccountSelect, costAccount);
    }
    await this.editNodeSaveButton.dispatchEvent('click');
    await expect(this.editNodeFormLabel).not.toBeVisible({ timeout: 10000 });
  }

  // ── Delete node ────────────────────────────────────────────────────────────

  async deleteNodeByCode(code: string): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.getTreeNodeByCode(code)
      .getByRole('button', { name: 'Delete node' })
      .click({ force: true });
    await this.page.waitForTimeout(1000);
  }

  // By index (legacy — prefer code-based methods above) ───────────────────────
  async clickEditNodeByIndex(index: number = 0): Promise<void> {
    await this.editNodeButtons.nth(index).dispatchEvent('click');
  }

  async clickAddChildNodeByIndex(index: number = 0): Promise<void> {
    await this.addChildNodeButtons.nth(index).dispatchEvent('click');
  }

  async clickDeleteNodeByIndex(index: number = 0): Promise<void> {
    this.page.once('dialog', dialog => dialog.accept());
    await this.deleteNodeButtons.nth(index).click();
    await this.page.waitForTimeout(1000);
  }

  // ── Apply Template modal ───────────────────────────────────────────────────

  async clickApplyTemplate(): Promise<void> {
    await this.applyTemplateButton.dispatchEvent('click');
    await this.applyTemplateHeading.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyApplyTemplateModalVisible(): Promise<void> {
    await this.verifyElementVisible(this.applyTemplateHeading);
    await this.verifyElementVisible(this.templateBuildingButton);
    await this.verifyElementVisible(this.templatePowerButton);
    await this.verifyElementVisible(this.templateRoadButton);
  }

  async selectTemplate(templateName: 'Building' | 'Power' | 'Road'): Promise<void> {
    const buttonMap = {
      Building: this.templateBuildingButton,
      Power:    this.templatePowerButton,
      Road:     this.templateRoadButton,
    };
    await buttonMap[templateName].dispatchEvent('click');
    await expect(this.applyTemplateHeading).not.toBeVisible({ timeout: 15000 });
  }

  async cancelApplyTemplate(): Promise<void> {
    await this.cancelTemplateButton.dispatchEvent('click');
    await expect(this.applyTemplateHeading).not.toBeVisible({ timeout: 5000 });
  }

  // Handles the native browser confirm dialog that fires when selecting a template
  async applyTemplateAndAccept(templateName: 'Building' | 'Power' | 'Road'): Promise<void> {
    const buttonMap = {
      Building: this.templateBuildingButton,
      Power:    this.templatePowerButton,
      Road:     this.templateRoadButton,
    };
    this.page.once('dialog', dialog => dialog.accept());
    await buttonMap[templateName].click();
    await expect(this.applyTemplateHeading).not.toBeVisible({ timeout: 15000 });
  }

  // ── Generate WBS with AI dialog ────────────────────────────────────────────

  async openGenerateWbsAiDialog(): Promise<void> {
    await this.generateWithAiButton.dispatchEvent('click');
    await this.generateWbsAiDialog.waitFor({ state: 'visible', timeout: 10000 });
  }

  async verifyGenerateWbsAiDialogOpen(): Promise<void> {
    await this.verifyElementVisible(this.generateWbsAiHeading);
    await this.verifyElementVisible(this.fromScratchButton);
    await this.verifyElementVisible(this.fromDocumentButton);
  }

  async switchToFromScratchTab(): Promise<void> {
    await this.fromScratchButton.dispatchEvent('click');
    await this.wbsProjectTypeSelect.waitFor({ state: 'visible', timeout: 5000 });
  }

  async switchToFromDocumentTab(): Promise<void> {
    await this.fromDocumentButton.dispatchEvent('click');
    await this.wbsDocumentUploadInput.waitFor({ state: 'attached', timeout: 5000 });
  }

  async verifyFromScratchModeElements(): Promise<void> {
    await this.verifyElementVisible(this.wbsProjectTypeSelect);
    await this.verifyElementVisible(this.wbsDescribeInput);
    await this.verifyElementVisible(this.wbsAdditionalContextInput);
    await this.verifyElementVisible(this.wbsTargetDepthSelect);
    await this.verifyElementVisible(this.generateWbsButton);
    await this.verifyElementVisible(this.cancelWbsAiButton);
  }

  async verifyFromDocumentModeElements(): Promise<void> {
    await this.verifyElementVisible(this.fromDocumentUploadArea);
    await this.verifyElementVisible(this.wbsDocProjectTypeSelect);
    await this.verifyElementVisible(this.wbsDocTargetDepthSelect);
    await this.verifyElementVisible(this.generateFromDocumentWbsButton);
    await this.verifyElementVisible(this.cancelWbsAiButton);
  }

  async verifyFromDocumentDefaultState(): Promise<void> {
    await this.verifyElementVisible(this.fromDocumentUploadArea);
  }

  // ── Apply Template helpers ─────────────────────────────────────────────────

  async verifyApplyTemplateInfoText(): Promise<void> {
    await this.verifyElementVisible(this.applyTemplateInfoText);
  }

  // ── Tree node name verification ────────────────────────────────────────────

  async verifyNodeNameInTree(code: string, name: string): Promise<void> {
    await expect(this.getTreeNodeByCode(code)).toContainText(name, { timeout: 10000 });
  }

  async cancelGenerateWbsAiDialog(): Promise<void> {
    await this.cancelWbsAiButton.dispatchEvent('click');
    await this.generateWbsAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async closeGenerateWbsAiDialog(): Promise<void> {
    await this.generateWbsAiCloseButton.dispatchEvent('click');
    await this.generateWbsAiDialog.waitFor({ state: 'hidden', timeout: 10000 });
  }

  async verifyAiGeneratingState(): Promise<void> {
    await this.aiGeneratingText.waitFor({ state: 'visible', timeout: 15000 });
    await this.verifyElementVisible(this.aiGeneratingText);
  }

  // Waits for the loading spinner to disappear — success closes the dialog,
  // failure resets to the form. Either way the loading text is gone.
  async waitForAiCompletion(timeoutMs: number = 120000): Promise<void> {
    await this.aiGeneratingText.waitFor({ state: 'hidden', timeout: timeoutMs });
  }

  // Waits for AI generation to finish — handles both From Scratch (loading text visible
  // then hidden) and From Document (may complete immediately without visible loading text).
  async waitForAiGenerationOrClose(timeoutMs: number = 120000): Promise<void> {
    await Promise.race([
      this.aiGeneratingText.waitFor({ state: 'hidden', timeout: timeoutMs }).catch(() => {}),
      this.generateWbsAiDialog.waitFor({ state: 'hidden', timeout: timeoutMs }).catch(() => {}),
    ]);
    await this.page.waitForTimeout(1000);
  }

  async dismissAiDialogIfOpen(): Promise<void> {
    const visible = await this.generateWbsAiDialog.isVisible().catch(() => false);
    if (visible) {
      await this.closeGenerateWbsAiDialog();
    }
  }

  // ── Tree cleanup helpers ───────────────────────────────────────────────────

  // Ensures a tree node is EXPANDED (idempotent — never collapses an already-open node).
  async expandNodeByCode(code: string): Promise<void> {
    const node = this.getTreeNodeByCode(code);
    if (!await node.isVisible().catch(() => false)) return;
    const countBefore = await this.editNodeButtons.count();
    await node.locator('button').first().click();
    await this.page.waitForTimeout(400);
    const countAfter = await this.editNodeButtons.count();
    if (countAfter < countBefore) {
      // Accidentally collapsed — click again to re-expand
      await node.locator('button').first().click();
      await this.page.waitForTimeout(400);
    }
  }

  // Deletes nodes bottom-up until count reaches targetCount.
  // Before each delete, expands the last row — if children appear they get deleted
  // first (so the server never rejects deleting a parent that still has children).
  async deleteNodesDownToCount(targetCount: number): Promise<void> {
    let count = await this.getWbsNodeCount();
    const maxAttempts = 150;
    // Scope to only tree node rows — elements that have an "Edit node" button
    const treeNodeRows = this.page
      .locator('[class*="cursor-pointer"]')
      .filter({ has: this.page.getByRole('button', { name: 'Edit node' }) });
    for (let i = 0; i < maxAttempts && count > targetCount; i++) {
      // Try to expand the last node — it may have hidden children
      const lastRow = treeNodeRows.last();
      const expandBtn = lastRow.locator('button').first();
      const countBefore = count;
      await expandBtn.click().catch(() => {});
      await this.page.waitForTimeout(300);
      const countAfterExpand = await this.getWbsNodeCount();

      if (countAfterExpand > countBefore) {
        // Children revealed — loop will delete them next iteration
        count = countAfterExpand;
        continue;
      }
      if (countAfterExpand < countBefore) {
        // Accidentally collapsed — re-expand
        await expandBtn.click().catch(() => {});
        await this.page.waitForTimeout(300);
        count = await this.getWbsNodeCount();
        continue;
      }

      // Node is a leaf (no children) — delete it
      // force: true bypasses the fixed "Ask AI" FAB that may overlap the button
      this.page.once('dialog', dialog => dialog.accept());
      await this.deleteNodeButtons.last().click({ force: true });
      await this.page.waitForTimeout(400);
      count = await this.getWbsNodeCount();
    }
  }

  // ── List view toolbar ──────────────────────────────────────────────────────

  async clickNewPackage(): Promise<void> {
    await this.newPackageButton.dispatchEvent('click');
  }

  async setGroupBy(option: '— none —' | 'Phase' | 'Parent WBS' | 'Contractor'): Promise<void> {
    await this.groupBySelect.selectOption(option);
  }

  // ── List view stats ────────────────────────────────────────────────────────

  async getListStatValue(stat: 'TOTAL' | 'DONE' | 'IN PROGRESS' | 'PLANNED' | 'AT RISK' | 'DELAYED'): Promise<string> {
    const statMap: Record<string, Locator> = {
      'TOTAL':       this.listStatTotal,
      'DONE':        this.listStatDone,
      'IN PROGRESS': this.listStatInProgress,
      'PLANNED':     this.listStatPlanned,
      'AT RISK':     this.listStatAtRisk,
      'DELAYED':     this.listStatDelayed,
    };
    return (await statMap[stat].textContent()) ?? '';
  }

  async verifyListStatVisible(stat: 'TOTAL' | 'DONE' | 'IN PROGRESS' | 'PLANNED' | 'AT RISK' | 'DELAYED'): Promise<void> {
    const statMap: Record<string, Locator> = {
      'TOTAL':       this.listStatTotal,
      'DONE':        this.listStatDone,
      'IN PROGRESS': this.listStatInProgress,
      'PLANNED':     this.listStatPlanned,
      'AT RISK':     this.listStatAtRisk,
      'DELAYED':     this.listStatDelayed,
    };
    await this.verifyElementVisible(statMap[stat]);
  }

  async verifyAllListStats(): Promise<void> {
    await this.verifyElementVisible(this.listStatTotal);
    await this.verifyElementVisible(this.listStatDone);
    await this.verifyElementVisible(this.listStatInProgress);
    await this.verifyElementVisible(this.listStatPlanned);
    await this.verifyElementVisible(this.listStatAtRisk);
    await this.verifyElementVisible(this.listStatDelayed);
  }

  // ── List view table helpers ────────────────────────────────────────────────

  getListRowByCode(code: string): Locator {
    return this.listTableRows.filter({ hasText: code });
  }

  async getListRowCount(): Promise<number> {
    return await this.listTableRows.count();
  }

  async verifyRowExistsInList(code: string): Promise<void> {
    await expect(this.getListRowByCode(code)).toBeVisible({ timeout: 10000 });
  }

  async verifyRowNotExistsInList(code: string): Promise<void> {
    await expect(this.getListRowByCode(code)).not.toBeVisible({ timeout: 10000 });
  }

  async clickOpenActivitiesForPackage(code: string): Promise<void> {
    await this.getListRowByCode(code)
      .getByRole('button', { name: 'Open activities for this work package' })
      .dispatchEvent('click');
  }

  // ── Backward-compat aliases ────────────────────────────────────────────────

  async verifyWbsElements(): Promise<void> { await this.verifyTreeViewElements(); }
  async fillAddWbsNodeForm(code: string, name: string): Promise<void> { await this.fillAddNodeForm(code, name); }
  async submitAddWbsNodeForm(): Promise<void> { await this.submitAddNodeForm(); }
  async cancelAddWbsNodeForm(): Promise<void> { await this.cancelAddNodeForm(); }
  async cancelEditWbsNode(): Promise<void> { await this.cancelEditNode(); }
  async clickFromScratch(): Promise<void> { await this.switchToFromScratchTab(); }
  async clickFromDocument(): Promise<void> { await this.switchToFromDocumentTab(); }
}