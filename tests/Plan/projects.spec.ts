import { test, expect } from '../../Fixtures/Plan/plan.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

test.describe('Plan — Projects', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Projects Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Projects Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Projects page and verify URL', async ({ projectsPage, page }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify URL contains /projects', async () => {
      await expect(page).toHaveURL(/.*\/projects/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify page heading is "Projects"', async () => {
      await projectsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle text is correct', async () => {
      await projectsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display search input on Projects page', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify search input is visible', async () => {
      await projectsPage.verifySearchInputVisible();
    });
  });

  test('TC004: Should display Status and Priority filter dropdowns', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify Status filter select is visible', async () => {
      await projectsPage.verifyStatusFilterVisible();
    });

    await test.step('Verify Priority filter select is visible', async () => {
      await projectsPage.verifyPriorityFilterVisible();
    });
  });

  test('TC005: Should display Status filter options from test data', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify all status options are available in the dropdown', async () => {
      const { statusOptions } = getEnvData(planData.projects);
      for (const opt of statusOptions) {
        await projectsPage.verifyElementVisible(
          projectsPage.statusSelect.locator(`option:has-text("${opt}")`),
        );
      }
    });
  });

  test('TC006: Should display Priority filter options from test data', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify all priority options are available in the dropdown', async () => {
      const { priorityOptions } = getEnvData(planData.projects);
      for (const opt of priorityOptions) {
        await projectsPage.verifyElementVisible(
          projectsPage.prioritySelect.locator(`option:has-text("${opt}")`),
        );
      }
    });
  });

  test('TC007: Should display Export CSV button', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify Export CSV button is visible', async () => {
      await projectsPage.verifyExportCsvButtonVisible();
    });
  });

  test('TC008: Should display New Project and Archived links', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify New Project link is visible', async () => {
      await projectsPage.verifyNewProjectLinkVisible();
    });

    await test.step('Verify Archived link is visible', async () => {
      await projectsPage.verifyArchivedLinkVisible();
    });
  });

  test('TC009: Should display the projects table with correct column headers', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify table is visible', async () => {
      await projectsPage.verifyTableVisible();
    });

    await test.step('Verify all column headers from test data are present', async () => {
      const { tableHeaders } = getEnvData(planData.projects);
      for (const header of tableHeaders) {
        await projectsPage.verifyElementVisible(
          projectsPage.tableHeaders.filter({ hasText: header }),
        );
      }
    });
  });

  test('TC010: Should display project rows in the table', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify at least one project row is displayed', async () => {
      const rowCount = await projectsPage.getRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  test('TC011: Should verify all Projects page elements are present', async ({ projectsPage }) => {
    await test.step('Navigate to Projects page', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Verify all page elements: heading, subtitle, search, filters, buttons, table', async () => {
      await projectsPage.verifyAllPageElements();
    });
  });
});
