import { test, expect } from '../../Fixtures/Navigation/side-nav.fixture';
import { Logger } from '../../Helpers/logger';
test.describe('Navigation — Top Bar', () => {
  test.beforeEach(async () => {
    Logger.testStart('Top Bar Navigation Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Top Bar Navigation Test', 'COMPLETED');
  });

  // ── Top bar presence ────────────────────────────────────────────────────

  test('TC001: Should display the top bar with all core elements after login', async ({ sideNavPage }) => {
    await test.step('Verify home link, search, and account menu are visible', async () => {
      await sideNavPage.verifyTopBarVisible();
    });

    await test.step('Verify notifications button is visible', async () => {
      await sideNavPage.verifyElementVisible(sideNavPage.notificationsButton);
    });

    await test.step('Verify help button is visible', async () => {
      await sideNavPage.verifyElementVisible(sideNavPage.helpButton);
    });

    await test.step('Verify New Project link is visible', async () => {
      await sideNavPage.verifyElementVisible(sideNavPage.newProjectLink);
    });

    await test.step('Verify dark mode toggle is visible', async () => {
      await sideNavPage.verifyElementVisible(sideNavPage.darkModeToggle);
    });

    await test.step('Verify Ask AI floating button is visible', async () => {
      await sideNavPage.verifyElementVisible(sideNavPage.askAiButton);
    });
  });

  // ── Home navigation ──────────────────────────────────────────────────────

  test('TC002: Should navigate to home when clicking the Bipros logo', async ({ sideNavPage, page }) => {
    await test.step('Navigate to a different page first', async () => {
      await sideNavPage.navigateTo('/projects');
      await page.waitForLoadState('domcontentloaded');
    });

    await test.step('Click the home link', async () => {
      await sideNavPage.navigateHome();
    });

    await test.step('Verify URL is the home page', async () => {
      await expect(page).toHaveURL(/.*\/v2\/?$/);
    });
  });

  // ── Module card navigation ───────────────────────────────────────────────

  test('TC003: Should navigate to Projects via module card on home screen', async ({ sideNavPage, page }) => {
    await test.step('Navigate home', async () => {
      await sideNavPage.navigateHome();
    });

    await test.step('Click the Projects module card', async () => {
      await sideNavPage.clickModuleCard('Projects');
    });

    await test.step('Verify URL contains /projects', async () => {
      await expect(page).toHaveURL(/.*\/projects/);
    });
  });

  test('TC004: Should navigate to Portfolios via module card on home screen', async ({ sideNavPage, page }) => {
    await test.step('Navigate home', async () => {
      await sideNavPage.navigateHome();
    });

    await test.step('Click the Portfolios module card', async () => {
      await sideNavPage.clickModuleCard('Portfolios');
    });

    await test.step('Verify URL contains /portfolios', async () => {
      await expect(page).toHaveURL(/.*\/portfolios/);
    });
  });

  test('TC005: Should navigate to Reports via module card on home screen', async ({ sideNavPage, page }) => {
    await test.step('Navigate home', async () => {
      await sideNavPage.navigateHome();
    });

    await test.step('Click the Reports module card', async () => {
      await sideNavPage.clickModuleCard('Reports');
    });

    await test.step('Verify URL contains /reports', async () => {
      await expect(page).toHaveURL(/.*\/reports/);
    });
  });

  // ── New Project shortcut ─────────────────────────────────────────────────

  test('TC006: Should navigate to New Project page from top bar link', async ({ sideNavPage, page }) => {
    await test.step('Click New Project in the top bar', async () => {
      await sideNavPage.click(sideNavPage.newProjectLink);
      await page.waitForLoadState('domcontentloaded');
    });

    await test.step('Verify URL contains /projects/new', async () => {
      await expect(page).toHaveURL(/.*\/projects\/new/);
    });
  });

  // ── Breadcrumbs ──────────────────────────────────────────────────────────

  test('TC007: Should show correct breadcrumb after navigating to a page', async ({ sideNavPage, page }) => {
    await test.step('Navigate to Admin Users page', async () => {
      await sideNavPage.navigateTo('/admin/users');
      await page.waitForLoadState('domcontentloaded');
    });

    await test.step('Verify breadcrumbs are visible', async () => {
      await sideNavPage.verifyElementVisible(sideNavPage.breadcrumbs);
    });

    await test.step('Verify breadcrumb text contains "Users"', async () => {
      const text = await sideNavPage.getBreadcrumbText();
      expect(text).toContain('Users');
    });
  });
});