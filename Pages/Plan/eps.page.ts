import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class EPSPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;
  readonly tipText: Locator;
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

  // ── Node form (side panel that opens on Add Root Node / Add Child) ────────
  readonly nodeFormHeading: Locator;
  readonly nodeCodeInput: Locator;
  readonly nodeNameInput: Locator;
  readonly nodeDescriptionInput: Locator;
  readonly saveNodeButton: Locator;
  readonly cancelNodeButton: Locator;

  constructor(page: Page) {
    super(page);

    this.pageHeading = page.locator('h1', { hasText: 'Enterprise Project Structure' });
    this.pageSubtitle = page.locator('p', { hasText: 'Manage the EPS hierarchy' });
    this.tipText = page.locator('p', { hasText: 'top-level organizational hierarchy' });
    this.sectionHeading = page.locator('h2', { hasText: 'EPS Hierarchy' });

    this.addRootNodeButton = page.locator('button', { hasText: 'Add Root Node' });
    this.expandAllButton = page.locator('button', { hasText: 'Expand All' });
    this.collapseAllButton = page.locator('button', { hasText: 'Collapse All' });

    this.searchInput = page.locator('input[placeholder="Search EPS by code or name…"]');
    this.treeList = page.locator('main ul').first();

    this.nodeDetailsPanelHeading = page.locator('h3', { hasText: 'Node Details' });
    this.nodeDetailsAddChildButton = page.locator('button', { hasText: 'Add Child' });
    this.nodeDetailsDeleteButton = page.locator('button', { hasText: 'Delete Node' });

    this.nodeFormHeading = page.getByText('Adding root-level node');
    this.nodeCodeInput = page.getByPlaceholder('Code', { exact: true });
    this.nodeNameInput = page.getByPlaceholder('Name', { exact: true });
    this.nodeDescriptionInput = page.getByPlaceholder('Description', { exact: true });
    this.saveNodeButton = page.locator('button', { hasText: 'Create' });
    this.cancelNodeButton = page.locator('button:has-text("Create") + button');
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToEPS(): Promise<void> {
    await this.goto('/eps');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Header verifications ──────────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Enterprise Project Structure');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
    await this.verifyText(this.pageSubtitle, 'Manage the EPS hierarchy');
  }

  async verifyTipTextVisible(): Promise<void> {
    await this.verifyElementVisible(this.tipText);
  }

  async verifySectionHeading(): Promise<void> {
    await this.verifyElementVisible(this.sectionHeading);
    await this.verifyText(this.sectionHeading, 'EPS Hierarchy');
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
    await this.verifyPageSubtitle();
    await this.verifyTipTextVisible();
    await this.verifyToolbarButtonsVisible();
    await this.verifySearchInputVisible();
  }

  // ── Tree helpers ──────────────────────────────────────────────────────────
  getTreeNodeByCode(nodeCode: string): Locator {
    return this.page.locator('main li').filter({ hasText: nodeCode }).first();
  }

  getTreeNodeByName(name: string): Locator {
    return this.page.locator('main li').filter({ hasText: name }).first();
  }

  async verifyNodeInTree(name: string): Promise<void> {
    await this.verifyElementVisible(this.getTreeNodeByName(name));
  }

  async verifyNodeNotInTree(identifier: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(
      this.page.locator('main li').filter({ hasText: identifier }).first()
    ).not.toBeVisible({ timeout: 15000 });
  }

  // ── Toolbar actions ───────────────────────────────────────────────────────
  async searchEPS(term: string): Promise<void> {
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

  // ── Node Details panel actions ────────────────────────────────────────────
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
    const row = this.page.locator('main li').filter({ hasText: nodeCode }).first();
    await row.hover();
    await row.getByRole('button', { name: 'Add child node' }).click();
    await this.page.waitForTimeout(500);
  }

  async editNode(nodeCode: string, newName: string): Promise<void> {
    const row = this.page.locator('main li').filter({ hasText: nodeCode }).first();
    await row.hover();
    await row.getByRole('button', { name: 'Edit' }).click();
    await this.page.waitForTimeout(300);
    const nameInput = row.locator('input[type="text"]').first();
    await nameInput.clear();
    await nameInput.fill(newName);
    await nameInput.locator('xpath=following-sibling::button[1]').click();
    await this.page.waitForTimeout(1000);
  }

  async cancelEditNode(nodeCode: string): Promise<void> {
    const row = this.page.locator('main li').filter({ hasText: nodeCode }).first();
    await row.hover();
    await row.getByRole('button', { name: 'Edit' }).click();
    await this.page.waitForTimeout(300);
    const nameInput = row.locator('input[type="text"]').first();
    await nameInput.locator('xpath=following-sibling::button[2]').click();
    await this.page.waitForTimeout(300);
  }

  async deleteNode(nodeCode: string): Promise<void> {
    const row = this.page.locator('main li').filter({ hasText: nodeCode }).first();
    await row.hover();
    await row.getByRole('button', { name: 'Delete' }).click();
    await this.page.waitForTimeout(2000);
  }

  // ── Node form verifications ───────────────────────────────────────────────
  async verifyNodeFormOpen(): Promise<void> {
    await this.verifyElementVisible(this.nodeCodeInput);
  }

  async verifyNodeFormClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.nodeCodeInput).not.toBeVisible();
  }

  // ── Node form actions ─────────────────────────────────────────────────────
  async fillNodeForm(data: { code: string; name: string; description?: string }): Promise<void> {
    await this.fill(this.nodeCodeInput, data.code);
    await this.fill(this.nodeNameInput, data.name);
    if (data.description && await this.nodeDescriptionInput.isVisible()) {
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
