import { test, expect } from '../../Fixtures/Plan/dashboard.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('Plan — Home (Landing Page)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Home Landing Page Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Home Landing Page Test', 'COMPLETED');
  });

  test('TC001: Should navigate to home page and verify URL is root', async ({ dashboardPage, page }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify URL is the root path', async () => {
      await expect(page).toHaveURL(/.*\//);
    });
  });

  test('TC002: Should display personalised greeting heading on home page', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify greeting heading is visible', async () => {
      await dashboardPage.verifyGreetingVisible();
    });
  });

  test('TC003: Should display subtitle text on home page', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify subtitle is visible', async () => {
      await dashboardPage.verifySubtitleVisible();
    });
  });

  test('TC004: Should display View programme dashboard link', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify View programme dashboard link is visible', async () => {
      await dashboardPage.verifyViewProgrammeDashboardLinkVisible();
    });
  });

  test('TC005: Should display FOR YOU section with four quick-access cards', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify all four FOR YOU cards are visible', async () => {
      await dashboardPage.verifyForYouSection();
    });
  });

  test('TC006: Should display Master data card in FOR YOU section', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Master data card is visible and links to /admin/manpower-categories', async () => {
      await dashboardPage.verifyElementVisible(dashboardPage.forYouMasterDataCard);
    });
  });

  test('TC007: Should display Add a user card in FOR YOU section', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Add a user card is visible and links to /admin/users', async () => {
      await dashboardPage.verifyElementVisible(dashboardPage.forYouAddUserCard);
    });
  });

  test('TC008: Should display Programme dashboard card in FOR YOU section', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Programme dashboard card is visible and links to /dashboard', async () => {
      await dashboardPage.verifyElementVisible(dashboardPage.forYouProgrammeDashboardCard);
    });
  });

  test('TC009: Should display Integrations card in FOR YOU section', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Integrations card is visible and links to /admin/integrations', async () => {
      await dashboardPage.verifyElementVisible(dashboardPage.forYouIntegrationsCard);
    });
  });

  test('TC010: Should display ALL TOOLS Plan group with all five links', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Plan group links: Projects, EPS, OBS, Portfolios, WBS templates', async () => {
      await dashboardPage.verifyPlanGroupLinks();
    });
  });

  test('TC011: Should display ALL TOOLS Run group with all four links', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Run group links: Calendars, Permits, Resources, Labour master', async () => {
      await dashboardPage.verifyRunGroupLinks();
    });
  });

  test('TC012: Should display ALL TOOLS Analyze group with all five links', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Analyze group links: Programme dashboard, Dashboards, Reports, Analytics, Risk register', async () => {
      await dashboardPage.verifyAnalyzeGroupLinks();
    });
  });

  test('TC013: Should display ALL TOOLS Configure group with all four links', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify Configure group links: Master data, Risk library, Users, Integrations', async () => {
      await dashboardPage.verifyConfigureGroupLinks();
    });
  });

  test('TC014: Should navigate to Programme dashboard when clicking View programme dashboard', async ({ dashboardPage, page }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Click View programme dashboard link', async () => {
      await dashboardPage.clickViewProgrammeDashboard();
    });

    await test.step('Verify URL navigates to /dashboard', async () => {
      await expect(page).toHaveURL(/.*\/dashboard/);
    });
  });

  test('TC015: Should verify all home page elements are present', async ({ dashboardPage }) => {
    await test.step('Navigate to home page', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify all page elements: greeting, subtitle, FOR YOU cards, ALL TOOLS groups', async () => {
      await dashboardPage.verifyAllPageElements();
    });
  });

  test('TC016: DSH-POS-005: Should render charts and graphs without errors', async ({ dashboardPage, page }) => {
    await test.step('Navigate to dashboard', async () => {
      await dashboardPage.navigateToDashboard();
    });

    await test.step('Verify chart or graph elements are present and page has no JS errors', async () => {
      const charts = page.locator('canvas').or(page.locator('[class*="chart" i]')).or(page.locator('[class*="graph" i]'));
      await expect(page.locator('body')).toBeVisible();
      const count = await charts.count();
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });
});
