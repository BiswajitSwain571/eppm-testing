import { test, expect } from '../../Fixtures/Plan/project-activities.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import activitiesData from '../../Test-data/Plan/activities.data.json';

const { projectId: PROJECT_ID } = getEnvData(activitiesData.page);
const { activityId: ACTIVITY_ID, activityCode: ACTIVITY_CODE } = getEnvData(activitiesData.activityDetail);
const tableHeaders = getEnvData(activitiesData.tableHeaders);

test.describe('Plan — Project Activities Tab', () => {
  test('Activities: navigation, list view, toolbar, views, dialogs, New Activity form, activity detail page', async ({ projectActivitiesPage, page }) => {
    Logger.testStart('Project Activities Tab Test');

    // ── TC001: Navigate to Activities tab and verify URL ─────────────────────
    await test.step('TC001: Navigate to Activities tab and verify URL contains /activities', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*\/activities/);
    });

    // ── TC002: Activities tab button is active ───────────────────────────────
    await test.step('TC002: Verify Activities tab button is active', async () => {
      await projectActivitiesPage.verifyActivitiesTabActive();
    });

    // ── TC003: Page header ───────────────────────────────────────────────────
    await test.step('TC003: Verify project name and project code are visible in the header', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.projectName);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.projectCode);
    });

    // ── TC004: Breadcrumb ────────────────────────────────────────────────────
    await test.step('TC004: Verify breadcrumb shows Projects link', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.breadcrumbProjects);
    });

    // ── TC005: Activities heading and subtitle ───────────────────────────────
    await test.step('TC005: Verify Activities heading, subtitle and main toolbar are visible', async () => {
      await projectActivitiesPage.verifyActivitiesPageElements();
    });

    // ── TC006: Main toolbar buttons ──────────────────────────────────────────
    await test.step('TC006: Verify Assign Supervisor, Generate with AI and New Activity buttons are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.assignSupervisorButton);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.generateWithAiButton);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.newActivityButton);
    });

    // ── TC007: Filter bar ────────────────────────────────────────────────────
    await test.step('TC007: Verify Run Schedule, All Activities, 4-Week Look-Ahead and 13-Week Look-Ahead filter buttons are visible', async () => {
      await projectActivitiesPage.verifyFilterBar();
    });

    // ── TC008: View toggle buttons ───────────────────────────────────────────
    await test.step('TC008: Verify List, WBS Tree, Gantt and Network view toggle buttons are visible', async () => {
      await projectActivitiesPage.verifyViewToggleButtons();
    });

    // ── TC009: Activities table visible in List view ─────────────────────────
    await test.step('TC009: Verify activities table is visible in the default List view', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    // ── TC010: List view table headers ────────────────────────────────────────
    await test.step('TC010: Verify all expected table column headers are present (Code, Name, Duration, % Complete, Status, Float, Planned Start/Finish, ES, EF, LS, LF, Actions, Deps)', async () => {
      await projectActivitiesPage.verifyTableHeaders(tableHeaders);
    });

    // ── TC011: New Activity form — navigate, verify elements, cancel ─────────
    await test.step('TC011: Navigate to New Activity form, verify all fields and Create Activity button, then cancel', async () => {
      await projectActivitiesPage.clickNewActivity();
      await projectActivitiesPage.verifyNewActivityFormElements();
      await projectActivitiesPage.cancelNewActivityForm();
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    // ── TC012: Generate Activities with AI dialog — open ────────────────────
    await test.step('TC012: Open Generate Activities with AI dialog and verify heading and From scratch / From document tabs', async () => {
      await projectActivitiesPage.openGenerateActivitiesAiDialog();
      await projectActivitiesPage.verifyGenerateActivitiesAiDialogOpen();
    });

    // ── TC013: From scratch tab elements ────────────────────────────────────
    await test.step('TC013: Switch to From scratch tab and verify Description, Additional Context, Target Activity Count, Default Duration fields and Generate button', async () => {
      await projectActivitiesPage.switchToAiFromScratchTab();
      await projectActivitiesPage.verifyActivitiesAiFromScratchElements();
    });

    // ── TC014: From document tab elements ───────────────────────────────────
    await test.step('TC014: Switch to From document tab and verify Generate from document button is visible', async () => {
      await projectActivitiesPage.switchToAiFromDocumentTab();
      await projectActivitiesPage.verifyActivitiesAiFromDocumentElements();
    });

    // ── TC015: Cancel AI dialog ──────────────────────────────────────────────
    await test.step('TC015: Cancel the Generate Activities with AI dialog and verify it is dismissed', async () => {
      await projectActivitiesPage.cancelGenerateActivitiesAiDialog();
      await expect(projectActivitiesPage.generateActivitiesAiDialog).not.toBeVisible();
    });

    // ── TC016: Assign Supervisor dialog — open, verify elements, cancel ──────
    await test.step('TC016: Open Assign Supervisor dialog, verify filter input, activity search, All/Unassigned/Has supervisor tabs, Save and Cancel buttons, then close', async () => {
      await projectActivitiesPage.openAssignSupervisorDialog();
      await projectActivitiesPage.verifyAssignSupervisorDialogOpen();
      await projectActivitiesPage.closeAssignSupervisorDialog();
      await expect(projectActivitiesPage.assignSupervisorDialog).not.toBeVisible();
    });

    // ── TC017: Navigate to activity detail page ──────────────────────────────
    await test.step(`TC017: Click View on activity ${ACTIVITY_CODE} and verify detail page URL`, async () => {
      await projectActivitiesPage.clickViewActivityByCode(ACTIVITY_CODE);
      await expect(page).toHaveURL(new RegExp(`.*\/activities\/${ACTIVITY_ID}`));
    });

    // ── TC018: Activity detail — header ──────────────────────────────────────
    await test.step('TC018: Verify activity code heading, name, Draft status badge, Lock and Edit buttons, and draft banner are visible', async () => {
      await projectActivitiesPage.verifyActivityDetailHeader();
    });

    // ── TC019: Activity detail — stats cards ─────────────────────────────────
    await test.step('TC019: Verify all stats card labels are visible: Status, % Complete, Duration, Remaining, Total Float, Slack, Free Float, Critical', async () => {
      await projectActivitiesPage.verifyActivityStatsCards();
    });

    // ── TC020: Activity detail — Supervisor section ───────────────────────────
    await test.step('TC020: Verify Supervisor label and Change button are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.supervisorLabel);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.supervisorChangeButton);
    });

    // ── TC021: Activity detail — Dates section ────────────────────────────────
    await test.step('TC021: Verify Dates section heading and all 8 date field labels (Planned Start/Finish, Early Start/Finish, Late Start/Finish, Actual Start/Finish)', async () => {
      await projectActivitiesPage.verifyActivityDatesSection();
    });

    // ── TC022: Activity detail — Resource Demand section ──────────────────────
    await test.step('TC022: Verify Resource Demand heading, Recompute button, and all 4 sub-section headings (Manpower, Equipment, Material, Sub-Contractor Requirements) with their select inputs', async () => {
      await projectActivitiesPage.verifyResourceDemandSection();
    });

    // ── TC023: Activity detail — Cost Account and Cost & Earned Value sections ─
    await test.step('TC023: Verify Cost Account and Cost & Earned Value section headings are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.costAccountHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.costAndEarnedValueHeading);
    });

    // ── TC024: Activity detail — Steps section ────────────────────────────────
    await test.step('TC024: Verify Steps section heading and Add Step button are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.stepsHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.addStepButton);
    });

    // ── TC025: Activity detail — Work Activity Master and Calendar sections ────
    await test.step('TC025: Verify Work Activity (master) and Calendar section headings are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.workActivityMasterHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.calendarHeading);
    });

    // ── TC026: Activity detail — Dependencies section ─────────────────────────
    await test.step('TC026: Verify Dependencies heading, Predecessors and Successors sub-headings with their Add buttons are visible', async () => {
      await projectActivitiesPage.verifyActivityDependenciesSection();
    });

    Logger.testEnd('Project Activities Tab Test', 'COMPLETED');
  });
});