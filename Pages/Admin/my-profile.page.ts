import { Page } from '@playwright/test';
import { BasePage } from '../base.page';

export class MyProfilePage extends BasePage {
  // Header user-menu trigger (avatar / initials button)
  readonly userMenuTrigger   = this.page.locator('[data-testid="user-menu"], [aria-label*="user menu" i], [aria-label*="profile" i], button:has([class*="avatar" i])').first();

  // Profile page elements
  readonly profileHeading    = this.page.getByRole('heading', { name: /profile|my profile/i }).first();
  readonly displayNameInput  = this.page.getByLabel(/display name|full name|name/i).first();
  readonly emailInput        = this.page.getByLabel(/email/i).first();
  readonly saveButton        = this.page.getByRole('button', { name: /save|update/i }).first();
  readonly cancelButton      = this.page.getByRole('button', { name: /cancel/i }).first();

  // Password section
  readonly currentPasswordInput = this.page.getByLabel(/current password/i).first();
  readonly newPasswordInput     = this.page.getByLabel(/new password/i).first();
  readonly confirmPasswordInput = this.page.getByLabel(/confirm password/i).first();

  // Profile picture
  readonly avatarUploadInput = this.page.locator('input[type="file"]').first();

  constructor(page: Page) {
    super(page);
  }

  async navigateToProfile(): Promise<void> {
    await this.page.goto('/profile');
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }

  async openViaUserMenu(): Promise<void> {
    await this.userMenuTrigger.click();
    const profileLink = this.page.getByRole('menuitem', { name: /profile|my profile/i }).first();
    await profileLink.click();
    await this.page.waitForLoadState('networkidle', { timeout: 15000 });
  }
}
