import { test, expect } from '../../Fixtures/Plan/project-overview.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const { projectId: PROJECT_ID, projectCode: PROJECT_CODE } = getEnvData(planData.overviewProject);

test.describe('Plan — Project Overview Tab', () => {
  test('Overview: navigation, tip banner, KPI cards, timeline preview, project health, work packages, project details sidebar', async ({ projectOverviewPage, page }) => {
    Logger.testStart('Project Overview Tab Test');

    // ── TC001: Navigate to Overview tab and verify URL ───────────────────────
    await test.step('TC001: Navigate to project Overview tab and verify URL contains ?tab=overview', async () => {
      await projectOverviewPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(new RegExp(`.*\\/projects\\/${PROJECT_ID}.*tab=overview`));
    });

    // ── TC002: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC002: Verify breadcrumb shows Projects link', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.breadcrumbProjects);
    });

    // ── TC003: Tip banner ────────────────────────────────────────────────────
    await test.step('TC003: Verify tip banner "Tip · Project Overview" is visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.tipBanner);
    });

    // ── TC004: Open dashboards button ────────────────────────────────────────
    await test.step('TC004: Verify "Open dashboards" button is visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.openDashboardsButton);
    });

    // ── TC005: KPI cards ─────────────────────────────────────────────────────
    await test.step('TC005: Verify all 4 KPI cards are visible — Overall Progress, Budget Utilised, Tasks Completed, Open Issues', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.overallProgressCard);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.budgetUtilisedCard);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.tasksCompletedCard);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.openIssuesCard);
    });

    // ── TC006: Project Timeline Preview ──────────────────────────────────────
    await test.step('TC006: Verify "Project Timeline Preview" heading and subtitle "Top WBS phases · 6-month window" are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.timelinePreviewHeading);
      await projectOverviewPage.verifyElementVisible(
        page.getByText('Top WBS phases · 6-month window'),
      );
    });

    // ── TC007: Project Health ─────────────────────────────────────────────────
    await test.step('TC007: Verify "Project Health" heading and legend labels (On Track, At Risk, Delayed) are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.projectHealthHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.healthLegendOnTrack);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.healthLegendAtRisk);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.healthLegendDelayed);
    });

    // ── TC008: Work Package Status table ──────────────────────────────────────
    await test.step('TC008: Verify "Work Package Status" heading and table column headers (#, Package, Contractor, Prog %, Status, Due) are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.workPackageStatusHeading);
      await projectOverviewPage.verifyElementVisible(
        projectOverviewPage.workPackageTable.getByRole('columnheader', { name: '#' }),
      );
      await projectOverviewPage.verifyElementVisible(
        projectOverviewPage.workPackageTable.getByRole('columnheader', { name: 'Package' }),
      );
      await projectOverviewPage.verifyElementVisible(
        projectOverviewPage.workPackageTable.getByRole('columnheader', { name: 'Contractor' }),
      );
      await projectOverviewPage.verifyElementVisible(
        projectOverviewPage.workPackageTable.getByRole('columnheader', { name: 'Prog %' }),
      );
      await projectOverviewPage.verifyElementVisible(
        projectOverviewPage.workPackageTable.getByRole('columnheader', { name: 'Status' }),
      );
      await projectOverviewPage.verifyElementVisible(
        projectOverviewPage.workPackageTable.getByRole('columnheader', { name: 'Due' }),
      );
    });

    // ── TC009: Active Alerts ──────────────────────────────────────────────────
    await test.step('TC009: Verify "Active Alerts" heading is visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.activeAlertsHeading);
    });

    // ── TC010: Site Conditions ────────────────────────────────────────────────
    await test.step('TC010: Verify "Site Conditions" heading and weather metric labels (Temp, Wind, Rain, AQI) are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.siteConditionsHeading);
      await projectOverviewPage.verifyElementVisible(page.getByText('Temp', { exact: true }));
      await projectOverviewPage.verifyElementVisible(page.getByText('Wind', { exact: true }));
      await projectOverviewPage.verifyElementVisible(page.getByText('Rain', { exact: true }));
      await projectOverviewPage.verifyElementVisible(page.getByText('AQI', { exact: true }));
    });

    // ── TC011: Project Setup checklist ────────────────────────────────────────
    await test.step('TC011: Verify "Project Setup" checklist heading is visible in Project Details sidebar', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.projectSetupHeading);
    });

    // ── TC012: Code section ───────────────────────────────────────────────────
    await test.step(`TC012: Verify Code section heading is visible and shows project code ${PROJECT_CODE}`, async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.codeHeading);
      await expect(page.getByRole('paragraph').filter({ hasText: PROJECT_CODE })).toBeVisible();
    });

    // ── TC013: Status section and Activate Project button ─────────────────────
    await test.step('TC013: Verify Status section heading and "Activate Project" button are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.statusHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.activateProjectButton);
    });

    // ── TC014: Description section ────────────────────────────────────────────
    await test.step('TC014: Verify Description heading is visible in Project Details sidebar', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.descriptionHeading);
    });

    // ── TC015: Documents section ──────────────────────────────────────────────
    await test.step('TC015: Verify Documents heading and "Open Documents" button are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.documentsHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.openDocumentsButton);
    });

    // ── TC016: Planned dates ──────────────────────────────────────────────────
    await test.step('TC016: Verify Planned Start Date and Planned Finish Date section headings are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.plannedStartDateHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.plannedFinishDateHeading);
    });

    // ── TC017: Priority and Data Date ─────────────────────────────────────────
    await test.step('TC017: Verify Priority and Data Date section headings are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.priorityHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.dataDateHeading);
    });

    // ── TC018: Budget at Completion ───────────────────────────────────────────
    await test.step('TC018: Verify "Budget at Completion (BAC)" heading and "Set Budget" button are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.budgetAtCompletionHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.setBudgetButton);
    });

    // ── TC019: Project Category & Corridor ────────────────────────────────────
    await test.step('TC019: Verify "Project Category & Corridor" section heading is visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.projectCategoryHeading);
    });

    // ── TC020: Primary Contract ───────────────────────────────────────────────
    await test.step('TC020: Verify "Primary Contract" section heading is visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.primaryContractHeading);
    });

    // ── TC021: Key Performance Indicators ────────────────────────────────────
    await test.step('TC021: Verify "Key Performance Indicators" heading and "Recalculate" button are visible', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.kpiHeading);
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.recalculateButton);
    });

    Logger.testEnd('Project Overview Tab Test', 'COMPLETED');
  });
});
