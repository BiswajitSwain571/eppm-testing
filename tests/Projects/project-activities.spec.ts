import { test, expect } from '../../Fixtures/Plan/project-activities.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import activitiesData from '../../Test-data/Plan/activities.data.json';

const { projectId: PROJECT_ID } = getEnvData(activitiesData.page);
const { activityId: ACTIVITY_ID } = getEnvData(activitiesData.activityDetail);
const tableHeaders = getEnvData(activitiesData.tableHeaders);
const newActivity  = getEnvData(activitiesData.newActivity);

test.describe('Plan — Project Activities Tab', () => {

  // ── TC001: Page structure ──────────────────────────────────────────────────
  test('TC001: Navigate to Activities tab — verify URL, project header, breadcrumbs, heading and subtitle', async ({ projectActivitiesPage, page }) => {
    Logger.testStart('TC001 Activities Page Structure');

    await test.step('TC001-01: Navigate to the project activities page', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('TC001-02: Verify URL contains /activities', async () => {
      await expect(page).toHaveURL(/.*\/activities/);
    });

    await test.step('TC001-03: Verify Activities heading (h1) and subtitle are present in the page content area', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesSubtitle);
    });

    await test.step('TC001-04: Verify Projects breadcrumb link is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.breadcrumbProjects);
    });

    await test.step('TC001-05: Verify Activities heading and "View and manage project activities" subtitle are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesSubtitle);
    });

    Logger.testEnd('TC001 Activities Page Structure', 'COMPLETED');
  });

  // ── TC002: Main toolbar ────────────────────────────────────────────────────
  test('TC002: Main toolbar — Assign Supervisor, Generate with AI and New Activity buttons are visible and enabled', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC002 Main Toolbar');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC002-01: Verify Assign Supervisor button is visible and enabled', async () => {
      await expect(projectActivitiesPage.assignSupervisorButton).toBeVisible();
      await expect(projectActivitiesPage.assignSupervisorButton).toBeEnabled();
    });

    await test.step('TC002-02: Verify Generate with AI button is visible and enabled', async () => {
      await expect(projectActivitiesPage.generateWithAiButton).toBeVisible();
      await expect(projectActivitiesPage.generateWithAiButton).toBeEnabled();
    });

    await test.step('TC002-03: Verify New Activity button is visible and enabled', async () => {
      await expect(projectActivitiesPage.newActivityButton).toBeVisible();
      await expect(projectActivitiesPage.newActivityButton).toBeEnabled();
    });

    Logger.testEnd('TC002 Main Toolbar', 'COMPLETED');
  });

  // ── TC003: Filter bar ──────────────────────────────────────────────────────
  test('TC003: Filter bar — Run Schedule, All Activities, 4-Week Look-Ahead and 13-Week Look-Ahead buttons are visible', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC003 Filter Bar');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC003-01: Verify Run Schedule button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.runScheduleButton);
    });

    await test.step('TC003-02: Verify All Activities filter button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.allActivitiesFilter);
    });

    await test.step('TC003-03: Verify 4-Week Look-Ahead filter button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.fourWeekLookAheadFilter);
    });

    await test.step('TC003-04: Verify 13-Week Look-Ahead filter button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.thirteenWeekLookAheadFilter);
    });

    Logger.testEnd('TC003 Filter Bar', 'COMPLETED');
  });

  // ── TC004: View toggles ────────────────────────────────────────────────────
  test('TC004: View toggles — List, WBS Tree, Gantt and Network toggle buttons are visible', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC004 View Toggles');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC004-01: Verify List view toggle is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.listViewButton);
    });

    await test.step('TC004-02: Verify WBS Tree view toggle is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.wbsTreeViewButton);
    });

    await test.step('TC004-03: Verify Gantt view toggle is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.ganttViewButton);
    });

    await test.step('TC004-04: Verify Network view toggle is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.networkViewButton);
    });

    Logger.testEnd('TC004 View Toggles', 'COMPLETED');
  });

  // ── TC005: List view table ─────────────────────────────────────────────────
  test('TC005: List view — activities table is visible and all 14 column headers are present', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC005 List View Table');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC005-01: Verify activities table is visible in the default List view', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    await test.step('TC005-02: Verify all 14 column headers — Code, Name, Duration, % Complete, Status, Float, Planned Start/Finish, ES, EF, LS, LF, Actions, Deps', async () => {
      await projectActivitiesPage.verifyTableHeaders(tableHeaders);
    });

    Logger.testEnd('TC005 List View Table', 'COMPLETED');
  });

  // ── TC006: Gantt view ──────────────────────────────────────────────────────
  test('TC006: Gantt view — switch to Gantt and verify zoom slider and progress spotlight date inputs', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC006 Gantt View');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC006-01: Click the Gantt view toggle button', async () => {
      await projectActivitiesPage.switchToGanttView();
    });

    await test.step('TC006-02: Verify zoom slider is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.ganttZoomSlider);
    });

    await test.step('TC006-03: Verify Progress Spotlight Start and End date inputs are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.ganttProgressSpotlightStartInput);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.ganttProgressSpotlightEndInput);
    });

    Logger.testEnd('TC006 Gantt View', 'COMPLETED');
  });

  // ── TC007: Network view ────────────────────────────────────────────────────
  test('TC007: Network view — switch to Network and verify Manage Relationships button', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC007 Network View');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC007-01: Click the Network view toggle button', async () => {
      await projectActivitiesPage.switchToNetworkView();
    });

    await test.step('TC007-02: Verify Manage Relationships button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.manageRelationshipsButton);
    });

    Logger.testEnd('TC007 Network View', 'COMPLETED');
  });

  // ── TC008: WBS Tree view ───────────────────────────────────────────────────
  test('TC008: WBS Tree view — switch to WBS Tree and verify activities table is visible', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC008 WBS Tree View');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC008-01: Click the WBS Tree view toggle button', async () => {
      await projectActivitiesPage.switchToWbsTreeView();
    });

    await test.step('TC008-02: Verify activities table is visible in WBS Tree view', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    Logger.testEnd('TC008 WBS Tree View', 'COMPLETED');
  });

  // ── TC009: New Activity form ───────────────────────────────────────────────
  test('TC009: New Activity form — navigate to /activities/new, verify all required fields and Create Activity button, then cancel', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC009 New Activity Form');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC009-01: Click New Activity and verify navigation to the New Activity form', async () => {
      await projectActivitiesPage.clickNewActivity();
    });

    await test.step('TC009-02: Verify New Activity heading and subtitle are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.newActivityHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.newActivitySubtitle);
    });

    await test.step('TC009-03: Verify Activity Code and Name input fields are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activityCodeInput);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activityNameInput);
    });

    await test.step('TC009-04: Verify Activity Type, Duration Type and % Complete Type selects are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activityTypeSelect);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.durationTypeSelect);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.percentCompleteTypeSelect);
    });

    await test.step('TC009-05: Verify Duration spinbutton and WBS Node picker button are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.durationInput);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.wbsNodePicker);
    });

    await test.step('TC009-06: Verify Planned Start Date and Planned Finish Date inputs are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.plannedStartDateInput);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.plannedFinishDateInput);
    });

    await test.step('TC009-07: Verify Create Activity and Cancel buttons are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.createActivityButton);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.cancelButton);
    });

    await test.step('TC009-08: Click Cancel and navigate back to activities list', async () => {
      await projectActivitiesPage.cancelNewActivityForm();
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    Logger.testEnd('TC009 New Activity Form', 'COMPLETED');
  });

  // ── TC010: Activity CRUD ───────────────────────────────────────────────────
  test('TC010: Activity CRUD — create a new activity with unique code, verify it appears in the list, then navigate to its detail page', async ({ projectActivitiesPage, page }) => {
    Logger.testStart('TC010 Activity CRUD');

    const uniqueSuffix = Date.now().toString().slice(-5);
    const activityCode = `AUTO-ACT-${uniqueSuffix}`;
    const activityName = `${newActivity.name} ${uniqueSuffix}`;

    await test.step('TC010-01: Navigate to the New Activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(PROJECT_ID);
    });

    await test.step('TC010-02: Fill Activity Code and Name fields', async () => {
      await projectActivitiesPage.fill(projectActivitiesPage.activityCodeInput, activityCode);
      await projectActivitiesPage.fill(projectActivitiesPage.activityNameInput, activityName);
    });

    await test.step('TC010-03: Select a WBS node (first available option from the picker)', async () => {
      await projectActivitiesPage.selectFirstAvailableWbsNode();
    });

    await test.step('TC010-04: Fill Planned Start and Finish dates', async () => {
      await projectActivitiesPage.fill(projectActivitiesPage.plannedStartDateInput, newActivity.plannedStart);
      await projectActivitiesPage.fill(projectActivitiesPage.plannedFinishDateInput, newActivity.plannedFinish);
    });

    await test.step('TC010-05: Submit the form and wait for navigation', async () => {
      await projectActivitiesPage.submitNewActivityForm();
    });

    await test.step('TC010-06: Navigate to activities list, switch to List view and verify the new activity row is visible', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      await projectActivitiesPage.switchToListView();
      await projectActivitiesPage.verifyActivityInTable(activityCode);
    });

    await test.step('TC010-07: Click View on the new activity and verify the detail page loads', async () => {
      await projectActivitiesPage.clickViewActivityByCode(activityCode);
      await expect(page).toHaveURL(/.*\/activities\/.+/);
    });

    Logger.info(`Created activity: ${activityName} (${activityCode})`);
    Logger.testEnd('TC010 Activity CRUD', 'COMPLETED');
  });

  // ── TC011: Activity detail page ────────────────────────────────────────────
  test('TC011: Activity detail page — navigate to ACT_001 and verify header, stats, supervisor, dates, resource demand, steps and dependencies', async ({ projectActivitiesPage, page }) => {
    Logger.testStart('TC011 Activity Detail Page');

    await test.step('TC011-01: Navigate directly to the activity detail page', async () => {
      await projectActivitiesPage.navigateToActivityDetail(PROJECT_ID, ACTIVITY_ID);
    });

    await test.step('TC011-02: Verify URL contains the activity ID', async () => {
      await expect(page).toHaveURL(new RegExp(`.*\/activities\/${ACTIVITY_ID}`));
    });

    await test.step('TC011-03: Verify detail header — activity code, name, Draft badge, Lock and Edit buttons, draft banner', async () => {
      await projectActivitiesPage.verifyActivityDetailHeader();
    });

    await test.step('TC011-04: Verify stats card labels — Status, % Complete, Duration, Remaining, Total Float, Slack, Free Float, Critical', async () => {
      await projectActivitiesPage.verifyActivityStatsCards();
    });

    await test.step('TC011-05: Verify Supervisor label and Change button are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.supervisorLabel);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.supervisorChangeButton);
    });

    await test.step('TC011-06: Verify Dates section — heading and all 8 date field labels (Planned/Early/Late/Actual Start/Finish)', async () => {
      await projectActivitiesPage.verifyActivityDatesSection();
    });

    await test.step('TC011-07: Verify Resource Demand section — heading, Recompute button, Manpower/Equipment/Material/Sub-Contractor sub-sections', async () => {
      await projectActivitiesPage.verifyResourceDemandSection();
    });

    await test.step('TC011-08: Verify Cost Account and Cost & Earned Value section headings are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.costAccountHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.costAndEarnedValueHeading);
    });

    await test.step('TC011-09: Verify Steps section heading and Add Step button are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.stepsHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.addStepButton);
    });

    await test.step('TC011-10: Verify Work Activity (master) and Calendar section headings are visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.workActivityMasterHeading);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.calendarHeading);
    });

    await test.step('TC011-11: Verify Dependencies section — heading, Predecessors and Successors sub-headings with their Add buttons', async () => {
      await projectActivitiesPage.verifyActivityDependenciesSection();
    });

    Logger.testEnd('TC011 Activity Detail Page', 'COMPLETED');
  });

  // ── TC012: Generate with AI dialog ────────────────────────────────────────
  test('TC012: Generate Activities with AI — verify From scratch fields, From document tab, and cancel dialog', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC012 Generate with AI');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC012-01: Click Generate with AI and verify dialog opens with heading and From scratch/From document tabs', async () => {
      await projectActivitiesPage.openGenerateActivitiesAiDialog();
      await projectActivitiesPage.verifyGenerateActivitiesAiDialogOpen();
    });

    await test.step('TC012-02: Switch to From scratch tab and verify Description, Additional Context, Target Activity Count, Default Duration fields and Generate button', async () => {
      await projectActivitiesPage.switchToAiFromScratchTab();
      await projectActivitiesPage.verifyActivitiesAiFromScratchElements();
    });

    await test.step('TC012-03: Switch to From document tab and verify Generate from document button is visible', async () => {
      await projectActivitiesPage.switchToAiFromDocumentTab();
      await projectActivitiesPage.verifyActivitiesAiFromDocumentElements();
    });

    await test.step('TC012-04: Cancel the dialog and verify it is dismissed', async () => {
      await projectActivitiesPage.cancelGenerateActivitiesAiDialog();
      await expect(projectActivitiesPage.generateActivitiesAiDialog).not.toBeVisible();
    });

    Logger.testEnd('TC012 Generate with AI', 'COMPLETED');
  });

  // ── TC013: Assign Supervisor dialog ───────────────────────────────────────
  test('TC013: Assign Supervisor dialog — open, verify filter/search/tabs/buttons, then close via drawer close button', async ({ projectActivitiesPage }) => {
    Logger.testStart('TC013 Assign Supervisor Dialog');

    await projectActivitiesPage.navigateTo(PROJECT_ID);

    await test.step('TC013-01: Click Assign Supervisor and verify the bulk-assign drawer opens', async () => {
      await projectActivitiesPage.openAssignSupervisorDialog();
    });

    await test.step('TC013-02: Verify Assign Supervisor heading, supervisor filter input, activity search input, All/Unassigned/Has supervisor tabs, Select all shown, Save and Cancel buttons', async () => {
      await projectActivitiesPage.verifyAssignSupervisorDialogOpen();
    });

    await test.step('TC013-03: Close the drawer and verify it is dismissed', async () => {
      await projectActivitiesPage.closeAssignSupervisorDialog();
      await expect(projectActivitiesPage.assignSupervisorDialog).not.toBeVisible();
    });

    Logger.testEnd('TC013 Assign Supervisor Dialog', 'COMPLETED');
  });

});
