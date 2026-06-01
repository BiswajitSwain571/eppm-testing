import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from '../base.page';

export class EPSPage extends BasePage {
  // ── Page header ───────────────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Tip / info banner ─────────────────────────────────────────────────────
  readonly tipBanner: Locator;
  readonly tipTitle: Locator;

  // ── Toolbar ───────────────────────────────────────────────────────────────
  readonly addRootNodeButton: Locator;
  readonly expandAllButton: Locator;
  readonly collapseAllButton: Locator;

  // ── Search ────────────────────────────────────────────────────────────────
  readonly searchInput: Locator;
  readonly clearSearchButton: Locator;
  readonly searchMatchCount: Locator;
  readonly searchResultsDropdown: Locator;

  // ── Inline add/child form (appears above the tree) ────────────────────────
  // Label reads "Adding root-level node" OR "Adding child under: CODE - Name"
  readonly inlineFormLabel: Locator;
  readonly nodeCodeInput: Locator;
  readonly nodeNameInput: Locator;
  readonly createNodeButton: Locator;
  readonly cancelNodeButton: Locator;

  // ── Delete confirmation panel ─────────────────────────────────────────────
  readonly deleteConfirmHeading: Locator;
  readonly deleteConfirmText: Locator;
  readonly deleteConfirmButton: Locator;
  readonly deleteCancelButton: Locator;

  // ── Tree ──────────────────────────────────────────────────────────────────
  readonly treeList: Locator;

  constructor(page: Page) {
    super(page);

    // Header
    this.pageHeading  = page.getByRole('heading', { level: 1, name: 'Enterprise Project Structure' });
    this.pageSubtitle = page.locator('p', { hasText: 'Manage the EPS hierarchy' });

    // Tip banner
    this.tipBanner = page.locator('p', { hasText: 'top-level organizational hierarchy' }).locator('..');
    this.tipTitle  = page.locator('*', { hasText: 'Tip · Enterprise Project Structure' }).first();

    // Toolbar
    this.addRootNodeButton = page.getByRole('button', { name: 'Add Root Node' });
    this.expandAllButton   = page.getByRole('button', { name: 'Expand All' });
    this.collapseAllButton = page.getByRole('button', { name: 'Collapse All' });

    // Search
    this.searchInput          = page.getByPlaceholder('Search EPS by code or name…');
    this.clearSearchButton    = page.locator('button[title="Clear search"], button[aria-label="Clear search"]');
    this.searchMatchCount     = page.locator('*').filter({ hasText: /^\d+ match/ }).first();
    this.searchResultsDropdown = page.locator('ul').filter({ has: page.locator('li[cursor="pointer"], li[class*="cursor"]') }).first();

    // Inline node form
    this.inlineFormLabel  = page.locator('*', { hasText: /^Adding (root-level node|child under:)/ }).first();
    this.nodeCodeInput    = page.getByPlaceholder('Code', { exact: true });
    this.nodeNameInput    = page.getByPlaceholder('Name', { exact: true });
    this.createNodeButton = page.getByRole('button', { name: 'Create' });
    // Cancel is the icon-only button immediately after Create
    this.cancelNodeButton = page.locator('button', { hasText: 'Create' }).locator('xpath=following-sibling::button[1]');

    // Delete confirmation panel (not a dialog role — plain panel)
    this.deleteConfirmHeading  = page.getByRole('heading', { name: 'Delete EPS Node' });
    this.deleteConfirmText     = page.locator('p', { hasText: 'This action cannot be undone' });
    // Confirm button has text content "Delete"; node action buttons have only title (no textContent)
    this.deleteConfirmButton   = page.locator('button', { hasText: 'Delete' });
    this.deleteCancelButton    = page.locator('button', { hasText: 'Cancel' });

    // Tree
    this.treeList = page.locator('main ul').first();
  }

  // ── Navigation ────────────────────────────────────────────────────────────
  async navigateToEPS(): Promise<void> {
    await this.goto('/eps');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Page-level verifications ──────────────────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
  }

  async verifyTipBannerVisible(): Promise<void> {
    await this.verifyElementVisible(this.tipTitle);
  }

  async verifyToolbarVisible(): Promise<void> {
    await this.verifyElementVisible(this.addRootNodeButton);
    await this.verifyElementVisible(this.expandAllButton);
    await this.verifyElementVisible(this.collapseAllButton);
  }

  async verifySearchVisible(): Promise<void> {
    await this.verifyElementVisible(this.searchInput);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyPageSubtitle();
    await this.verifyTipBannerVisible();
    await this.verifyToolbarVisible();
    await this.verifySearchVisible();
    await this.verifyElementVisible(this.treeList);
  }

  // ── Node locators ─────────────────────────────────────────────────────────

  // Returns the <li> that DIRECTLY owns the code span (not an ancestor li)
  getNodeLi(nodeCode: string): Locator {
    // Navigate from the code span up to its nearest li ancestor so that
    // parent lis containing this code in nested children are excluded
    return this.page.getByText(nodeCode, { exact: true })
      .locator('xpath=ancestor::li[1]')
      .first();
  }

  // Hover over a node row to reveal the action buttons (Add child, Edit, Delete)
  async hoverNode(nodeCode: string): Promise<void> {
    // Scope to the direct child div to avoid descending into nested child li elements
    await this.getNodeLi(nodeCode).locator('> div [role="button"]').first().hover();
    await this.page.waitForTimeout(200);
  }

  // ── Tree verifications ────────────────────────────────────────────────────
  async verifyNodeExists(nodeCode: string): Promise<void> {
    await this.verifyElementVisible(this.getNodeLi(nodeCode));
  }

  async verifyNodeNotExists(nodeCode: string): Promise<void> {
    await expect(this.getNodeLi(nodeCode)).not.toBeVisible({ timeout: 10000 });
  }

  async getNodeCount(): Promise<number> {
    return this.page.locator('ul li').count();
  }

  // ── Expand / Collapse node ────────────────────────────────────────────────
  // Toggle the expand/collapse chevron on a node that has children
  async toggleNodeExpand(nodeCode: string): Promise<void> {
    const li = this.getNodeLi(nodeCode);
    // The expand toggle is the button without a title attribute
    await li.locator('button:not([title])').first().click();
    await this.page.waitForTimeout(300);
  }

  async clickExpandAll(): Promise<void> {
    await this.click(this.expandAllButton);
    await this.page.waitForTimeout(500);
  }

  async clickCollapseAll(): Promise<void> {
    await this.click(this.collapseAllButton);
    await this.page.waitForTimeout(500);
  }

  // ── Search ────────────────────────────────────────────────────────────────
  async searchEPS(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(400);
  }

  async clearSearch(): Promise<void> {
    await this.click(this.clearSearchButton);
    await this.page.waitForTimeout(300);
  }

  async getSearchMatchText(): Promise<string> {
    return this.getText(this.searchMatchCount);
  }

  async verifySearchMatchCount(expected: number): Promise<void> {
    await this.verifyText(this.searchMatchCount, `${expected} match`);
  }

  // ── Add Root Node ─────────────────────────────────────────────────────────
  async clickAddRootNode(): Promise<void> {
    await this.click(this.addRootNodeButton);
    await this.verifyElementVisible(this.nodeCodeInput);
  }

  // ── Add Child Node ────────────────────────────────────────────────────────
  async clickAddChildNode(parentCode: string): Promise<void> {
    await this.hoverNode(parentCode);
    // > div:not([class*="ml"]) excludes the indented children container (div.ml-6)
    await this.getNodeLi(parentCode).locator('> div:not([class*="ml"]) button[title="Add child node"]').click();
    await this.verifyElementVisible(this.nodeCodeInput);
  }

  // ── Inline form helpers ───────────────────────────────────────────────────
  async verifyInlineFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.inlineFormLabel);
    await this.verifyElementVisible(this.nodeCodeInput);
    await this.verifyElementVisible(this.nodeNameInput);
    await this.verifyElementVisible(this.createNodeButton);
  }

  async verifyInlineFormLabel(expectedText: string): Promise<void> {
    await this.verifyText(this.inlineFormLabel, expectedText);
  }

  async fillNodeForm(data: { code: string; name: string }): Promise<void> {
    await this.fill(this.nodeCodeInput, data.code);
    await this.fill(this.nodeNameInput, data.name);
  }

  async submitNodeForm(): Promise<void> {
    await this.click(this.createNodeButton);
    await this.page.waitForTimeout(800);
  }

  async cancelNodeForm(): Promise<void> {
    await this.click(this.cancelNodeButton);
    await this.page.waitForTimeout(300);
  }

  // ── Add node (combined) ───────────────────────────────────────────────────
  async addRootNode(code: string, name: string): Promise<void> {
    await this.clickAddRootNode();
    await this.fillNodeForm({ code, name });
    await this.submitNodeForm();
    await this.verifyNodeExists(code);
  }

  async addChildNode(parentCode: string, code: string, name: string): Promise<void> {
    await this.clickAddChildNode(parentCode);
    await this.fillNodeForm({ code, name });
    await this.submitNodeForm();
  }

  // ── Edit node (inline) ────────────────────────────────────────────────────
  async clickEditNode(nodeCode: string): Promise<void> {
    await this.hoverNode(nodeCode);
    await this.getNodeLi(nodeCode).locator('> div:not([class*="ml"]) button[title="Edit"]').click();
    await this.page.waitForTimeout(300);
  }

  async saveInlineEdit(nodeCode: string): Promise<void> {
    // Save button has green class (text-success); Cancel is grey (text-text-muted)
    await this.getNodeLi(nodeCode).locator('button[class*="text-success"]').click();
    await this.page.waitForTimeout(800);
  }

  async cancelInlineEdit(nodeCode: string): Promise<void> {
    // Cancel is the second action button in edit mode (grey)
    await this.getNodeLi(nodeCode).locator('div[role="button"] button').nth(1).click();
    await this.page.waitForTimeout(300);
  }

  async editNodeName(nodeCode: string, newName: string): Promise<void> {
    await this.clickEditNode(nodeCode);
    await this.page.waitForTimeout(300);
    // In edit mode the div[role="button"] contains an input — scope everything to that row
    const editRow = this.page.locator('main ul [role="button"]').filter({
      has: this.page.locator('input'),
    }).first();
    await editRow.locator('input').first().fill(newName);
    // Save = first button inside the edit row (green checkmark, always before cancel)
    await editRow.locator('button').first().click();
    await this.page.waitForTimeout(800);
    await this.verifyNodeExists(nodeCode);
  }

  // ── Delete node ───────────────────────────────────────────────────────────
  async clickDeleteNode(nodeCode: string): Promise<void> {
    await this.hoverNode(nodeCode);
    // dispatchEvent bypasses the floating Ask AI button which physically overlaps bottom nodes
    await this.getNodeLi(nodeCode).locator('> div:not([class*="ml"]) button[title="Delete"]').dispatchEvent('click');
    await this.verifyElementVisible(this.deleteConfirmHeading);
  }

  async confirmDelete(): Promise<void> {
    await this.click(this.deleteConfirmButton);
    await this.page.waitForTimeout(800);
  }

  async cancelDelete(): Promise<void> {
    await this.click(this.deleteCancelButton);
    await this.page.waitForTimeout(300);
  }

  async deleteNode(nodeCode: string): Promise<void> {
    await this.clickDeleteNode(nodeCode);
    await this.confirmDelete();
    await this.verifyNodeNotExists(nodeCode);
  }

  // ── Delete confirmation verifications ─────────────────────────────────────
  async verifyDeleteConfirmVisible(): Promise<void> {
    await this.verifyElementVisible(this.deleteConfirmHeading);
    await this.verifyElementVisible(this.deleteConfirmButton);
    await this.verifyElementVisible(this.deleteCancelButton);
  }

  async verifyDeleteConfirmNotVisible(): Promise<void> {
    await expect(this.deleteConfirmHeading).not.toBeVisible({ timeout: 5000 });
  }

  async verifyInlineFormNotVisible(): Promise<void> {
    await expect(this.nodeCodeInput).not.toBeVisible({ timeout: 5000 });
  }
}