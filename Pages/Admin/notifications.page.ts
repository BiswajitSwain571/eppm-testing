import { Page } from '@playwright/test';
import { BasePage } from '../base.page';

export class NotificationsPage extends BasePage {
  // Header bell icon trigger
  readonly bellIcon          = this.page.locator('[data-testid*="notification" i], [aria-label*="notification" i], button:has([class*="bell" i])').first();
  readonly unreadBadge       = this.page.locator('[class*="badge" i], [data-testid*="badge" i]').first();

  // Notification panel / page
  readonly notificationPanel = this.page.locator('[role="dialog"], [class*="notification-panel" i], [class*="notifications" i]').first();
  readonly notificationItems = this.page.locator('[class*="notification-item" i], [data-testid*="notification-item" i]');
  readonly markAllReadButton = this.page.getByRole('button', { name: /mark all.*read|read all/i }).first();
  readonly emptyStateText    = this.page.getByText(/no notifications|nothing here|all caught up/i).first();

  constructor(page: Page) {
    super(page);
  }

  async navigateToNotifications(): Promise<void> {
    await this.page.goto('/notifications');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async openPanel(): Promise<void> {
    await this.bellIcon.click();
    await this.page.waitForTimeout(500);
  }
}
