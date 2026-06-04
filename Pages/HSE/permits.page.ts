import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class PermitsPage extends BasePage {
  // ── Page shell ────────────────────────────────────────────────
  readonly pageHeading: Locator;
  readonly pageSubtitle: Locator;

  // ── Summary stat cards ────────────────────────────────────────
  readonly statCards: Locator;
  readonly totalPermitsCard: Locator;
  readonly activePermitsCard: Locator;
  readonly pendingPermitsCard: Locator;
  readonly expiredPermitsCard: Locator;

  // ── Toolbar ───────────────────────────────────────────────────
  readonly newPermitButton: Locator;
  readonly searchInput: Locator;
  readonly statusFilterDropdown: Locator;
  readonly typeFilterDropdown: Locator;
  readonly dateRangeInput: Locator;
  readonly clearFiltersButton: Locator;

  // ── Table ─────────────────────────────────────────────────────
  readonly table: Locator;
  readonly tableHeaders: Locator;
  readonly tableRows: Locator;
  readonly emptyStateMessage: Locator;
  readonly paginationInfo: Locator;
  readonly nextPageButton: Locator;
  readonly prevPageButton: Locator;

  // ── Row actions ───────────────────────────────────────────────
  readonly viewButtons: Locator;
  readonly editButtons: Locator;
  readonly approveButtons: Locator;
  readonly rejectButtons: Locator;
  readonly revokeButtons: Locator;
  readonly deleteButtons: Locator;

  // ── Status badges ─────────────────────────────────────────────
  readonly statusBadges: Locator;
  readonly activeBadges: Locator;
  readonly pendingBadges: Locator;
  readonly expiredBadges: Locator;
  readonly revokedBadges: Locator;
  readonly rejectedBadges: Locator;

  // ── Create / Edit form ────────────────────────────────────────
  readonly formDialog: Locator;
  readonly formTitle: Locator;
  readonly permitTitleInput: Locator;
  readonly permitTypeDropdown: Locator;
  readonly projectDropdown: Locator;
  readonly issuedToInput: Locator;
  readonly locationInput: Locator;
  readonly validFromInput: Locator;
  readonly validToInput: Locator;
  readonly notesInput: Locator;
  readonly formSaveButton: Locator;
  readonly formCancelButton: Locator;

  // ── Confirmation dialog ───────────────────────────────────────
  readonly confirmDialog: Locator;
  readonly confirmButton: Locator;
  readonly cancelConfirmButton: Locator;

  // ── Toast notifications ───────────────────────────────────────
  readonly successToast: Locator;
  readonly errorToast: Locator;

  constructor(page: Page) {
    super(page);

    // Page shell
    this.pageHeading = page.locator('h1');
    this.pageSubtitle = page.locator('h1 + p, h1 ~ p').first();

    // Stat cards
    this.statCards = page.locator('[data-testid="stat-card"], [class*="stat-card"], [class*="summary-card"]');
    this.totalPermitsCard = page.locator('[data-testid="stat-total"], [class*="stat"]').filter({ hasText: /total/i });
    this.activePermitsCard = page.locator('[data-testid="stat-active"], [class*="stat"]').filter({ hasText: /active/i });
    this.pendingPermitsCard = page.locator('[data-testid="stat-pending"], [class*="stat"]').filter({ hasText: /pending/i });
    this.expiredPermitsCard = page.locator('[data-testid="stat-expired"], [class*="stat"]').filter({ hasText: /expired/i });

    // Toolbar
    this.newPermitButton = page.locator('button', { hasText: /new permit|create permit|add permit/i });
    this.searchInput = page.locator('input[placeholder*="search" i], input[type="search"]');
    this.statusFilterDropdown = page.locator('select[name="status"], [aria-label*="status" i], button:has-text("Status")');
    this.typeFilterDropdown = page.locator('select[name="type"], [aria-label*="type" i], button:has-text("Type")');
    this.dateRangeInput = page.locator('input[placeholder*="date" i], [data-testid="date-range"]');
    this.clearFiltersButton = page.locator('button', { hasText: /clear|reset/i });

    // Table
    this.table = page.locator('table');
    this.tableHeaders = page.locator('table thead th');
    this.tableRows = page.locator('table tbody tr');
    this.emptyStateMessage = page.locator('[data-testid="empty-state"], [class*="empty-state"], td:has-text("No permits")');
    this.paginationInfo = page.locator('[data-testid="pagination-info"], [class*="pagination"]').filter({ hasText: /of/ });
    this.nextPageButton = page.locator('button[aria-label="Next page"], button:has-text("Next")');
    this.prevPageButton = page.locator('button[aria-label="Previous page"], button:has-text("Previous")');

    // Row actions
    this.viewButtons = page.locator('button[aria-label="View"], button:has-text("View")');
    this.editButtons = page.locator('button[aria-label="Edit"], button:has-text("Edit")');
    this.approveButtons = page.locator('button[aria-label="Approve"], button:has-text("Approve")');
    this.rejectButtons = page.locator('button[aria-label="Reject"], button:has-text("Reject")');
    this.revokeButtons = page.locator('button[aria-label="Revoke"], button:has-text("Revoke")');
    this.deleteButtons = page.locator('button[aria-label="Delete"], button:has-text("Delete")');

    // Status badges
    this.statusBadges = page.locator('[data-testid="status-badge"], [class*="badge"], [class*="status"]');
    this.activeBadges = this.statusBadges.filter({ hasText: /^active$/i });
    this.pendingBadges = this.statusBadges.filter({ hasText: /^pending$/i });
    this.expiredBadges = this.statusBadges.filter({ hasText: /^expired$/i });
    this.revokedBadges = this.statusBadges.filter({ hasText: /^revoked$/i });
    this.rejectedBadges = this.statusBadges.filter({ hasText: /^rejected$/i });

    // Create/Edit form
    this.formDialog = page.locator('[role="dialog"], [data-testid="permit-form"]');
    this.formTitle = this.formDialog.locator('h2, h3');
    this.permitTitleInput = page.locator('input[name="title"], input[placeholder*="title" i]');
    this.permitTypeDropdown = page.locator('select[name="type"], [aria-label*="permit type" i]');
    this.projectDropdown = page.locator('select[name="project"], [aria-label*="project" i]');
    this.issuedToInput = page.locator('input[name="issuedTo"], input[placeholder*="issued to" i]');
    this.locationInput = page.locator('input[name="location"], input[placeholder*="location" i]');
    this.validFromInput = page.locator('input[name="validFrom"], input[placeholder*="valid from" i]');
    this.validToInput = page.locator('input[name="validTo"], input[placeholder*="valid to" i]');
    this.notesInput = page.locator('textarea[name="notes"], textarea[placeholder*="notes" i]');
    this.formSaveButton = this.formDialog.locator('button', { hasText: /^save$|^submit$|^create$/i });
    this.formCancelButton = this.formDialog.locator('button', { hasText: /^cancel$/i });

    // Confirmation dialog
    this.confirmDialog = page.locator('[role="alertdialog"], [data-testid="confirm-dialog"]');
    this.confirmButton = this.confirmDialog.locator('button', { hasText: /confirm|yes|delete/i });
    this.cancelConfirmButton = this.confirmDialog.locator('button', { hasText: /cancel|no/i });

    // Toasts
    this.successToast = page.locator('[role="alert"]').filter({ hasText: /success|created|saved|approved|rejected|revoked|deleted/i });
    this.errorToast = page.locator('[role="alert"]').filter({ hasText: /error|failed|invalid/i });
  }

  // ── Navigation ────────────────────────────────────────────────
  async navigateToPermits(): Promise<void> {
    await this.goto('/permits');
    await this.page.waitForLoadState('load', { timeout: 30000 });
  }

  // ── Page-level verifications ──────────────────────────────────
  async verifyPageHeading(): Promise<void> {
    await this.verifyElementVisible(this.pageHeading);
    await this.verifyText(this.pageHeading, 'Workers Permit Dashboard');
  }

  async verifyPageSubtitle(): Promise<void> {
    await this.verifyElementVisible(this.pageSubtitle);
  }

  async verifyAllPageElements(): Promise<void> {
    await this.verifyPageHeading();
    await this.verifyToolbarVisible();
    await this.verifyTableVisible();
  }

  // ── Stat cards ────────────────────────────────────────────────
  async verifyStatCardsVisible(): Promise<void> {
    await this.verifyElementVisible(this.totalPermitsCard);
    await this.verifyElementVisible(this.activePermitsCard);
    await this.verifyElementVisible(this.pendingPermitsCard);
    await this.verifyElementVisible(this.expiredPermitsCard);
  }

  async getStatCardCount(card: Locator): Promise<string> {
    return await card.locator('[class*="count"], [class*="number"], strong, span').first().innerText();
  }

  // ── Toolbar ───────────────────────────────────────────────────
  async verifyToolbarVisible(): Promise<void> {
    await this.verifyElementVisible(this.newPermitButton);
    await this.verifyElementVisible(this.searchInput);
  }

  async clickNewPermit(): Promise<void> {
    await this.click(this.newPermitButton);
    await this.page.waitForTimeout(400);
  }

  async searchPermit(term: string): Promise<void> {
    await this.fill(this.searchInput, term);
    await this.page.waitForTimeout(500);
  }

  async clearSearch(): Promise<void> {
    await this.fill(this.searchInput, '');
    await this.page.waitForTimeout(500);
  }

  async filterByStatus(status: string): Promise<void> {
    await this.click(this.statusFilterDropdown);
    await this.page.locator(`[role="option"]:has-text("${status}"), option:has-text("${status}")`).click();
    await this.page.waitForTimeout(500);
  }

  async filterByType(type: string): Promise<void> {
    await this.click(this.typeFilterDropdown);
    await this.page.locator(`[role="option"]:has-text("${type}"), option:has-text("${type}")`).click();
    await this.page.waitForTimeout(500);
  }

  // ── Table ─────────────────────────────────────────────────────
  async verifyTableVisible(): Promise<void> {
    await this.verifyElementVisible(this.table);
  }

  async verifyTableHeaders(expectedHeaders: string[]): Promise<void> {
    const { expect } = await import('@playwright/test');
    for (const header of expectedHeaders) {
      await expect(this.tableHeaders.filter({ hasText: header })).toBeVisible();
    }
  }

  async getRowCount(): Promise<number> {
    return await this.tableRows.count();
  }

  async verifyPermitInTable(identifier: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.tableRows.filter({ hasText: identifier })).toBeVisible();
  }

  async verifyPermitAbsentFromTable(identifier: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.tableRows.filter({ hasText: identifier })).not.toBeVisible();
  }

  async verifyEmptyState(): Promise<void> {
    await this.verifyElementVisible(this.emptyStateMessage);
  }

  // ── Row actions ───────────────────────────────────────────────
  async clickViewOnRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('button[aria-label="View"], button:has-text("View")').click();
    await this.page.waitForTimeout(400);
  }

  async clickEditOnRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('button[aria-label="Edit"], button:has-text("Edit")').click();
    await this.page.waitForTimeout(400);
  }

  async clickApproveOnRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('button[aria-label="Approve"], button:has-text("Approve")').click();
    await this.page.waitForTimeout(400);
  }

  async clickRejectOnRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('button[aria-label="Reject"], button:has-text("Reject")').click();
    await this.page.waitForTimeout(400);
  }

  async clickRevokeOnRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('button[aria-label="Revoke"], button:has-text("Revoke")').click();
    await this.page.waitForTimeout(400);
  }

  async clickDeleteOnRow(rowIndex: number): Promise<void> {
    await this.tableRows.nth(rowIndex).locator('button[aria-label="Delete"], button:has-text("Delete")').click();
    await this.page.waitForTimeout(400);
  }

  // ── Create / Edit form ────────────────────────────────────────
  async verifyFormVisible(): Promise<void> {
    await this.verifyElementVisible(this.formDialog);
  }

  async verifyFormFields(): Promise<void> {
    await this.verifyElementVisible(this.permitTitleInput);
    await this.verifyElementVisible(this.permitTypeDropdown);
    await this.verifyElementVisible(this.issuedToInput);
    await this.verifyElementVisible(this.validFromInput);
    await this.verifyElementVisible(this.validToInput);
  }

  async fillPermitForm(data: {
    title: string;
    type: string;
    issuedTo: string;
    location?: string;
    notes?: string;
  }): Promise<void> {
    await this.fill(this.permitTitleInput, data.title);
    await this.click(this.permitTypeDropdown);
    await this.page.locator(`[role="option"]:has-text("${data.type}"), option:has-text("${data.type}")`).click();
    await this.fill(this.issuedToInput, data.issuedTo);
    if (data.location) await this.fill(this.locationInput, data.location);
    if (data.notes) await this.fill(this.notesInput, data.notes);
  }

  async submitPermitForm(): Promise<void> {
    await this.click(this.formSaveButton);
    await this.page.waitForTimeout(500);
  }

  async cancelPermitForm(): Promise<void> {
    await this.click(this.formCancelButton);
    await this.page.waitForTimeout(300);
  }

  // ── Confirmation dialog ───────────────────────────────────────
  async confirmAction(): Promise<void> {
    await this.verifyElementVisible(this.confirmDialog);
    await this.click(this.confirmButton);
    await this.page.waitForTimeout(500);
  }

  async cancelAction(): Promise<void> {
    await this.verifyElementVisible(this.confirmDialog);
    await this.click(this.cancelConfirmButton);
    await this.page.waitForTimeout(300);
  }

  // ── Toast verifications ───────────────────────────────────────
  async verifySuccessToast(): Promise<void> {
    await this.verifyElementVisible(this.successToast);
  }

  async verifyErrorToast(): Promise<void> {
    await this.verifyElementVisible(this.errorToast);
  }
}
