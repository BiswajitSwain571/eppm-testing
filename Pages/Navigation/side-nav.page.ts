import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class SideNavPage extends BasePage {
  // ── Top bar ────────────────────────────────────────────────────────────────
  readonly topBar: Locator;
  readonly homeLink: Locator;
  readonly appSwitcherButton: Locator;
  readonly searchButton: Locator;
  readonly notificationsButton: Locator;
  readonly helpButton: Locator;
  readonly newProjectLink: Locator;
  readonly darkModeToggle: Locator;
  readonly accountMenuButton: Locator;
  readonly breadcrumbs: Locator;

  // ── Floating Ask AI ────────────────────────────────────────────────────────
  readonly askAiButton: Locator;

  constructor(page: Page) {
    super(page);

    this.topBar             = page.locator('header, banner').first();
    this.homeLink           = page.getByRole('link', { name: 'Bipros home' });
    this.appSwitcherButton  = page.getByRole('button', { name: 'Open app switcher' });
    this.searchButton       = page.getByRole('button', { name: /Search projects/ });
    this.notificationsButton = page.getByRole('button', { name: 'Notifications' });
    this.helpButton         = page.getByRole('button', { name: 'Help' });
    this.newProjectLink     = page.getByRole('link', { name: 'New project' });
    this.darkModeToggle     = page.getByRole('button', { name: /Switch to (dark|light) mode/ });
    this.accountMenuButton  = page.getByRole('button', { name: 'Open account menu' });
    this.breadcrumbs        = page.getByRole('navigation', { name: 'Breadcrumbs' });
    this.askAiButton        = page.getByRole('button', { name: 'Ask AI' });
  }

  async verifyTopBarVisible(): Promise<void> {
    await this.verifyElementVisible(this.homeLink);
    await this.verifyElementVisible(this.searchButton);
    await this.verifyElementVisible(this.accountMenuButton);
  }

  async navigateHome(): Promise<void> {
    await this.click(this.homeLink);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }

  async openSearch(): Promise<void> {
    await this.click(this.searchButton);
  }

  async openNotifications(): Promise<void> {
    await this.click(this.notificationsButton);
  }

  async openAccountMenu(): Promise<void> {
    await this.click(this.accountMenuButton);
  }

  async toggleDarkMode(): Promise<void> {
    await this.click(this.darkModeToggle);
  }

  async openAskAi(): Promise<void> {
    await this.click(this.askAiButton);
  }

  async getBreadcrumbText(): Promise<string> {
    return this.getText(this.breadcrumbs);
  }

  // ── Module navigation (direct URL) ────────────────────────────────────────

  async navigateTo(path: string): Promise<void> {
    await this.goto(path);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }

  // ── Home page module card links ───────────────────────────────────────────

  async clickModuleCard(name: string): Promise<void> {
    await this.click(this.page.getByRole('link', { name: new RegExp(name, 'i') }).first());
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
  }
}
