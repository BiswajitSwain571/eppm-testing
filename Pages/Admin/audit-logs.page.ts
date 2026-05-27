import { Page } from '@playwright/test';
import { BasePage } from '../base.page';

export class AuditLogsPage extends BasePage {
  readonly pageHeading    = this.page.getByRole('heading', { name: /audit log/i }).first();
  readonly table          = this.page.getByRole('table').first();
  readonly tableRows      = this.page.getByRole('row').filter({ hasNot: this.page.getByRole('columnheader') });

  // Filters
  readonly dateFromInput  = this.page.getByLabel(/from|start date/i).first();
  readonly dateToInput    = this.page.getByLabel(/to|end date/i).first();
  readonly userFilter     = this.page.getByLabel(/user/i).first();
  readonly actionFilter   = this.page.getByLabel(/action|type/i).first();
  readonly applyButton    = this.page.getByRole('button', { name: /apply|filter|search/i }).first();
  readonly exportButton   = this.page.getByRole('button', { name: /export/i }).first();

  constructor(page: Page) {
    super(page);
  }

  async navigateToAuditLogs(): Promise<void> {
    await this.page.goto('/admin/audit-logs');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async getRowCount(): Promise<number> {
    return this.tableRows.count();
  }
}
