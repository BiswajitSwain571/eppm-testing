import { test, expect } from '../../Fixtures/Control/control.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import controlData from '../../Test-data/Control/control.data.json';

test.describe('Control — Reports', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Reports Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Reports Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Reports page and verify URL', async ({ reportsPage, page }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify URL contains /reports', async () => {
      await expect(page).toHaveURL(/.*\/reports/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify page heading matches "Project & programme reports"', async () => {
      await reportsPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Single-canvas executive view"', async () => {
      await reportsPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the project picker button', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify "Select a projectâ€¦" button is visible', async () => {
      await reportsPage.verifyProjectPickerVisible();
    });
  });

  test('TC004: Should display Refresh and Export action buttons', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify Refresh and Export buttons are visible', async () => {
      await reportsPage.verifyActionButtonsVisible();
    });
  });

  test('TC005: Should display all three report type tabs', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify Project Reports, Standard Reports and Classic Reports tabs are visible', async () => {
      await reportsPage.verifyReportTabsVisible();
    });
  });

  test('TC006: Should display instruction text for the project picker', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify instruction text about using the project picker is visible', async () => {
      await reportsPage.verifyInstructionTextVisible();
    });
  });

  test('TC007: Should verify report tabs match test data', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify each tab from test data is present on the page', async () => {
      const { tabs } = getEnvData(controlData.reports);
      for (const tab of tabs) {
        await reportsPage.verifyElementVisible(reportsPage.page.locator(`button:has-text("${tab}")`));
      }
    });
  });

  test('TC008: Should verify all Reports page elements are present', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify all page elements: heading, subtitle, project picker, buttons, tabs and instruction text', async () => {
      await reportsPage.verifyAllPageElements();
    });
  });

  test('TC009: RPT-POS-002: Should generate a report after selecting a project and date range', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Select a project and apply date range, then verify report loads', async () => {
      test.fixme();
      // TODO: Click project picker, select a project, set date range, click Refresh and verify results
    });
  });

  test('TC010: RPT-POS-003: Should export the current report as CSV', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page and verify export button', async () => {
      await reportsPage.navigateToReports();
      await reportsPage.verifyActionButtonsVisible();
    });

    await test.step('Trigger CSV export and verify download starts', async () => {
      test.fixme();
      // TODO: Select a project, generate report, click Export → CSV, verify file download
    });
  });

  test('TC011: RPT-POS-004: Should export the current report as PDF', async () => {
    test.fixme();
    // TODO: Select project, generate report, click Export → PDF, verify download
  });

  test('TC012: RPT-POS-005: Should filter report results by a specific user', async () => {
    test.fixme();
    // TODO: Apply user filter on the report and verify only that user's data appears
  });

  test('TC013: RPT-NEG-006: Should show an error when end date is before start date', async () => {
    test.fixme();
    // TODO: Set end date earlier than start date, verify validation error or empty state
  });

  test('TC014: RPT-NEG-007: Should handle report generation for a future date range gracefully', async () => {
    test.fixme();
    // TODO: Set both dates in the future, verify empty result or appropriate message
  });

  test('TC015: RPT-NEG-008: Should restrict non-admin users from accessing sensitive report types', async () => {
    test.fixme();
    // TODO: Login as non-admin, verify certain report tabs/types are hidden or access-denied
  });

  test('TC016: RPT-NEG-009: Should remain stable when generating a report with a very large dataset', async ({ reportsPage }) => {
    await test.step('Navigate to Reports page', async () => {
      await reportsPage.navigateToReports();
    });

    await test.step('Verify page loads without crash for large-data project', async () => {
      test.fixme();
      // TODO: Select a known large-data project, click Refresh, verify no timeout or JS crash
    });
  });

  test('TC017: RPT-INT-011: Should produce a correctly formatted CSV that opens cleanly in Excel', async () => {
    test.fixme();
    // TODO: Export CSV, parse the downloaded file, verify headers and rows are well-formed
  });
});
