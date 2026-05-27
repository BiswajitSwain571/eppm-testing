import { test, expect } from '../../Fixtures/Plan/programme-dashboard.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

test.describe('Plan — Programme Dashboard (/dashboard)', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Programme Dashboard Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Programme Dashboard Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Programme dashboard and verify URL', async ({ programmeDashboardPage, page }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify URL contains /dashboard', async () => {
      await expect(page).toHaveURL(/.*\/dashboard/);
    });
  });

  test('TC002: Should display "Programme command centre" as the page heading', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify heading matches expected value from test data', async () => {
      const { expectedHeading } = getEnvData(planData.programmeDashboard);
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.pageHeading);
      await programmeDashboardPage.verifyText(programmeDashboardPage.pageHeading, expectedHeading);
    });
  });

  test('TC003: Should display Refresh button', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Refresh button is visible', async () => {
      await programmeDashboardPage.verifyRefreshButtonVisible();
    });
  });

  test('TC004: Should display Portfolio scorecard button', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Portfolio scorecard button is visible', async () => {
      await programmeDashboardPage.verifyPortfolioScorecardButtonVisible();
    });
  });

  test('TC005: Should display all five top-level KPI cards', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Total Project Value, Active Projects, At-Risk Active, Critical Risks and Overdue Tasks cards', async () => {
      await programmeDashboardPage.verifyKpiCards();
    });
  });

  test('TC006: Should display all secondary metric tiles', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Total Activities, Critical Path, Resources, Spent, Committed and Health Score tiles', async () => {
      await programmeDashboardPage.verifySecondaryMetrics();
    });
  });

  test('TC007: Should display Project lifecycle section with status distribution', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Project lifecycle section with Planned, Active and Completed bars', async () => {
      await programmeDashboardPage.verifyProjectLifecycleSection();
    });
  });

  test('TC008: Should display Recent projects section', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Recent projects heading is visible', async () => {
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.recentProjectsSection);
    });
  });

  test('TC009: Should display RAG mix section with On Track, At Risk and Critical badges', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify RAG mix heading is visible', async () => {
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.ragMixSection);
    });

    await test.step('Verify On Track, At Risk and Critical badges are visible', async () => {
      await programmeDashboardPage.verifyRagMixBadges();
    });
  });

  test('TC010: Should display Top delayed projects section', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Top delayed projects heading is visible', async () => {
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.topDelayedProjectsSection);
    });
  });

  test('TC011: Should display Top critical risks section', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Top critical risks heading is visible', async () => {
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.topCriticalRisksSection);
    });
  });

  test('TC012: Should display Next 6 months cash section', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Next 6 months cash heading is visible', async () => {
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.nextSixMonthsCashSection);
    });
  });

  test('TC013: Should display Jump back in section', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify Jump back in heading is visible', async () => {
      await programmeDashboardPage.verifyElementVisible(programmeDashboardPage.jumpBackInSection);
    });
  });

  test('TC014: Should display all six section headings on the Programme dashboard', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify all section headings: Recent projects, RAG mix, Top delayed, Top critical risks, Next 6 months cash, Jump back in', async () => {
      await programmeDashboardPage.verifyAllSectionHeadings();
    });
  });

  test('TC015: Should verify all Programme dashboard page elements are present', async ({ programmeDashboardPage }) => {
    await test.step('Navigate to Programme dashboard', async () => {
      await programmeDashboardPage.navigateToProgrammeDashboard();
    });

    await test.step('Verify all page elements: heading, KPI cards, metrics, sections', async () => {
      await programmeDashboardPage.verifyAllPageElements();
    });
  });
});
