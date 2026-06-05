import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class OBSPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly tipParagraph: Locator;
  readonly sectionHeading: Locator;

  // ── Toolbar ───────────────────────────────────────────────────────────────
  readonly addRootNodeButton: Locator;
  readonly expandAllButton: Locator;
  readonly collapseAllButton: Locator;

  // ── Search ────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;

  // ── Tree ──────────────────────────────────────────────────────────────────
  readonly treeList: Locator;

  // ── Node Details panel (opens when a tree node is clicked) ───────────────
  readonly nodeDetailsPanelHeading: Locator;
  readonly nodeDetailsAddChildButton: Locator;
  readonly nodeDetailsDeleteButton: Locator;

  // ── Node form (side panel that opens on Add Root Node / Add child node) ───
  readonly nodeFormHeading: Locator;
  readonly nodeCodeInput: Locator;
  readonly nodeNameInput: Locator;
  readonly nodeDescriptionInput: Locator;
  readonly saveNodeButton: Locator;
  readonly cancelNodeButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1', { hasText: 'OBS Management' });
    this.tipParagraph = page.locator('p', { hasText: 'Define your organizational hierarchy' });
    this.sectionHeading = page.locator('h2', { hasText: 'OBS Hierarchy' });

    this.addRootNodeButton = page.locator('button', { hasText: 'Add Root Node' });
    this.expandAllButton = page.locator('button', { hasText: 'Expand All' });
    this.collapseAllButton = page.locator('button', { hasText: 'Collapse All' });

    this.searchInput = page.locator('input[placeholder="Search OBS by code or name…"]');
    this.treeList = page.locator('main ul').first();

    this.nodeDetailsPanelHeading = page.locator('h3', { hasText: 'Node Details' });
    this.nodeDetailsAddChildButton = page.locator('button', { hasText: 'Add Child' });
    this.nodeDetailsDeleteButton = page.locator('button', { hasText: 'Delete Node' });

    this.nodeFormHeading = page.locator('h3', { hasText: 'Create New OBS Node' });
    this.nodeCodeInput = page.getByPlaceholder('e.g., OBS-001');
    this.nodeNameInput = page.getByPlaceholder('Node name');
    this.nodeDescriptionInput = page.getByPlaceholder('Node description (optional)');
    this.saveNodeButton = page.locator('button', { hasText: 'Create' });
    this.cancelNodeButton = page.locator('button', { hasText: 'Cancel' });
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToOBS(): Promise<void> {
    await this.goto('/obs');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Header verifications ──────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'OBS Management');
  }

  async verifyTipParagraph(): Promise<void> {
    await this.verifyElementVisible(this.tipParagraph);
  }

  async verifySectionHeading(): Promise<void> {
    await this.verifyElementVisible(this.sectionHeading);
    await this.verifyText(this.sectionHeading, 'OBS Hierarchy');
  }

  // ── Toolbar verifications ─────────────────────────────────────────────────
  async verifyToolbarButtonsVisible(): Promise<void> {
    await this.verifyElementVisible(this.addRootNodeButton);
    await this.verifyElementVisible(this.expandAllButton);
    await this.verifyElementVisible(this.collapseAllButton);
  }

  // ── Search verifications ──────────────────────────────────────────────────
  async verifySearchInputVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  // ── Composite verification ────────────────────────────────────────────────
  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyTipParagraph();
    await this.verifySectionHeading();
    await this.verifyToolbarButtonsVisible();
    await this.verifySearchInputVisible();
  }

  // ── Tree helpers ──────────────────────────────────────────────────────────
  getTreeNodeByName(name: string): Locator {
    return this.page.locator('main li').filter({ hasText: name }).first();
  }

  async verifyNodeInTree(name: string): Promise<void> {
    await this.verifyElementVisible(this.getTreeNodeByName(name));
  }

  // ── Toolbar actions ───────────────────────────────────────────────────────
  async searchOBS(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async clickExpandAll(): Promise<void> {
    await this.click(this.expandAllButton);
    await this.page.waitForTimeout(500);
  }

  async clickCollapseAll(): Promise<void> {
    await this.click(this.collapseAllButton);
    await this.page.waitForTimeout(500);
  }

  async clickAddRootNode(): Promise<void> {
    await this.click(this.addRootNodeButton);
    await this.page.waitForTimeout(500);
  }

  async clickNode(nodeCode: string): Promise<void> {
    const row = this.page
      .locator('main li')
      .filter({ hasText: nodeCode })
      .first();
    await this.click(row);
    await this.page.waitForTimeout(500);
  }

  async verifyNodeDetailsPanelOpen(): Promise<void> {
    await this.verifyElementVisible(this.nodeDetailsPanelHeading);
  }

  async clickAddChildNode(nodeCode: string): Promise<void> {
    await this.clickNode(nodeCode);
    await this.click(this.nodeDetailsAddChildButton);
    await this.page.waitForTimeout(500);
  }

  async deleteNode(nodeCode: string): Promise<void> {
    await this.clickNode(nodeCode);
    this.page.once('dialog', dialog => dialog.accept());
    await this.click(this.nodeDetailsDeleteButton);
    await this.page.waitForTimeout(2000);
  }

  async verifyNodeNotInTree(identifier: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(
      this.page.locator('main li').filter({ hasText: identifier }).first()
    ).not.toBeVisible({ timeout: 15000 });
  }

  // ── Node form verifications ───────────────────────────────────────────────
  async verifyNodeFormOpen(): Promise<void> {
    await this.verifyElementVisible(this.nodeFormHeading);
  }

  async verifyNodeFormClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.nodeFormHeading).not.toBeVisible();
  }

  // ── Node form actions ─────────────────────────────────────────────────────
  async fillNodeForm(data: { code: string; name: string; description?: string }): Promise<void> {
    await this.fill(this.nodeCodeInput, data.code);
    await this.fill(this.nodeNameInput, data.name);
    if (data.description) {
      await this.fill(this.nodeDescriptionInput, data.description);
    }
  }

  async saveNodeForm(): Promise<void> {
    await this.click(this.saveNodeButton);
    await this.page.waitForTimeout(1000);
  }

  async cancelNodeForm(): Promise<void> {
    await this.click(this.cancelNodeButton);
    await this.page.waitForTimeout(300);
  }
}
