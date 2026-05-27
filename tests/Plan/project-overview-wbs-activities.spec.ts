import { test, expect } from '../../Fixtures/Plan/plan.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const SPEC = 'Project — Overview / WBS / Activities';

test.describe(SPEC, () => {
  test.beforeEach(async ({ loginPage }) => {
    Logger.testStart(SPEC);
    await loginPage.navigateToLoginPage();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
  });

  test.afterEach(async () => {
    Logger.testEnd(SPEC, 'COMPLETED');
  });

  // ── Overview ──────────────────────────────────────────────────────────────

  test('TC001: Should find and open the target project from the Projects list', async ({ projectsPage, projectOverviewPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to Projects list', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step('Search for the project by name', async () => {
      await projectsPage.searchProject(project.searchTerm);
    });

    await test.step('Open the project by code', async () => {
      await projectsPage.clickProjectByCode(project.projectCode);
    });

    await test.step('Verify the Overview tab is active', async () => {
      await projectOverviewPage.verifyOverviewTabActive();
      await projectOverviewPage.verifyProjectName(project.projectName);
    });
  });

  test('TC002: Should display the correct project Code on the Overview tab', async ({ projectOverviewPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate directly to the project overview', async () => {
      await projectOverviewPage.navigateTo(project.projectId);
    });

    await test.step('Verify the Code card is visible and contains the expected code', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.projectCodeCard);
      await expect(projectOverviewPage.projectCodeCard).toContainText(project.projectCode);
    });
  });

  test('TC003: Should display the correct Description on the Overview tab', async ({ projectOverviewPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to project overview', async () => {
      await projectOverviewPage.navigateTo(project.projectId);
    });

    await test.step('Verify the Description section contains the expected text', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.descriptionSection);
      await expect(projectOverviewPage.descriptionSection).toContainText(project.description);
    });
  });

  test('TC004: Should display the correct Planned Finish Date on the Overview tab', async ({ projectOverviewPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to project overview', async () => {
      await projectOverviewPage.navigateTo(project.projectId);
    });

    await test.step('Verify the Planned Finish Date card is visible and contains the expected date', async () => {
      await projectOverviewPage.verifyElementVisible(projectOverviewPage.plannedFinishDate);
      await expect(projectOverviewPage.plannedFinishDate).toContainText(project.plannedFinishDate);
    });
  });

  // ── WBS ───────────────────────────────────────────────────────────────────

  test('TC005: Should show the Add WBS Node inline form when clicking Add WBS Node', async ({ projectWbsPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to the WBS tab', async () => {
      await projectWbsPage.navigateTo(project.projectId);
    });

    await test.step('Verify WBS toolbar elements are visible', async () => {
      await projectWbsPage.verifyWbsElements();
    });

    await test.step('Click Add WBS Node', async () => {
      await projectWbsPage.clickAddWbsNode();
    });

    await test.step('Verify the inline add-node form appears', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeFormLabel);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeCodeInput);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeNameInput);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeCreateButton);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeCancelButton);
    });
  });

  test('TC006: Should create a new WBS node and display it in the tree', async ({ projectWbsPage }) => {
    const project = getEnvData(planData.buildingProject);
    const wbs = getEnvData(planData.buildingProjectWbs);

    await test.step('Navigate to the WBS tab', async () => {
      await projectWbsPage.navigateTo(project.projectId);
    });

    await test.step('Record initial node count', async () => {
      await projectWbsPage.getWbsNodeCount();
    });

    await test.step('Fill and submit the Add WBS Node form', async () => {
      await projectWbsPage.clickAddWbsNode();
      await projectWbsPage.fillAddWbsNodeForm(wbs.nodeCode, wbs.nodeName);
      await projectWbsPage.submitAddWbsNodeForm();
    });

    await test.step('Verify the new node appears in the WBS tree', async () => {
      await expect(projectWbsPage.page.locator('body')).toContainText(wbs.nodeCode);
    });
  });

  test('TC007: Should open Generate with AI dialog, show From scratch and From document tabs, and verify From scratch elements', async ({ projectWbsPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to the WBS tab', async () => {
      await projectWbsPage.navigateTo(project.projectId);
    });

    await test.step('Click Generate with AI and verify the dialog opens', async () => {
      await projectWbsPage.openGenerateWbsAiDialog();
      await projectWbsPage.verifyGenerateWbsAiDialogOpen();
    });

    await test.step('Click From scratch and verify its form elements', async () => {
      await projectWbsPage.clickFromScratch();
      await projectWbsPage.verifyFromScratchModeElements();
    });

    await test.step('Verify From document tab is also available', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.fromDocumentButton);
    });

    await test.step('Close the dialog', async () => {
      await projectWbsPage.closeGenerateWbsAiDialog();
    });
  });

  // ── Activities ────────────────────────────────────────────────────────────

  test('TC008: Should display all form fields when creating a new activity', async ({ projectActivitiesPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to the Activities tab', async () => {
      await projectActivitiesPage.navigateTo(project.projectId);
    });

    await test.step('Click New Activity to open the form', async () => {
      await projectActivitiesPage.clickNewActivity();
    });

    await test.step('Verify all new activity form fields are visible', async () => {
      await projectActivitiesPage.verifyNewActivityFormElements();
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.plannedStartDateInput);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.plannedFinishDateInput);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.supervisorPicker);
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.calendarSelect);
    });
  });

  test('TC009: Should create a new activity and verify it appears in the list', async ({ projectActivitiesPage }) => {
    const project = getEnvData(planData.buildingProject);
    const activity = getEnvData(planData.buildingProjectActivity);

    await test.step('Navigate to the new activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(project.projectId);
    });

    await test.step('Fill in the activity form', async () => {
      await projectActivitiesPage.fillNewActivityForm({
        code: activity.activityCode,
        name: activity.activityName,
        activityType: activity.activityType,
        plannedStart: activity.startDate,
        plannedFinish: activity.finishDate,
      });
    });

    await test.step('Submit the form', async () => {
      await projectActivitiesPage.submitNewActivityForm();
    });

    await test.step('Verify the new activity is shown', async () => {
      await expect(projectActivitiesPage.page.locator('body')).toContainText(activity.activityCode);
    });
  });

  test('TC010: Should open Generate Activities with AI dialog and verify From scratch mode elements', async ({ projectActivitiesPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to the Activities tab', async () => {
      await projectActivitiesPage.navigateTo(project.projectId);
    });

    await test.step('Click Generate with AI and verify dialog opens', async () => {
      await projectActivitiesPage.openGenerateActivitiesAiDialog();
      await projectActivitiesPage.verifyGenerateActivitiesAiDialogOpen();
    });

    await test.step('Click From scratch and verify its form elements', async () => {
      await projectActivitiesPage.activitiesAiFromScratchButton.click();
      await projectActivitiesPage.verifyActivitiesAiFromScratchElements();
    });

    await test.step('Close the dialog', async () => {
      await projectActivitiesPage.closeGenerateActivitiesAiDialog();
    });
  });

  test('TC011: Should open Assign Supervisor dialog and verify all its elements', async ({ projectActivitiesPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to the Activities tab', async () => {
      await projectActivitiesPage.navigateTo(project.projectId);
    });

    await test.step('Click Assign Supervisor and verify dialog opens', async () => {
      await projectActivitiesPage.openAssignSupervisorDialog();
      await projectActivitiesPage.verifyAssignSupervisorDialogOpen();
    });

    await test.step('Verify filter tabs are clickable', async () => {
      await projectActivitiesPage.assignUnassignedTab.click();
      await projectActivitiesPage.assignHasSupervisorTab.click();
      await projectActivitiesPage.assignAllTab.click();
    });

    await test.step('Cancel and dismiss the dialog', async () => {
      await projectActivitiesPage.cancelAssignSupervisor();
    });
  });

  test('TC012: Should open an activity full-page view and verify all detail sections', async ({ projectActivitiesPage }) => {
    const project = getEnvData(planData.buildingProject);

    await test.step('Navigate to the Activities tab', async () => {
      await projectActivitiesPage.navigateTo(project.projectId);
    });

    await test.step('Open the first activity in full-page view', async () => {
      await projectActivitiesPage.viewActivityByIndex(0);
    });

    await test.step('Verify the activity detail page sections', async () => {
      await projectActivitiesPage.verifyActivityDetailPage();
    });

    await test.step('Verify action buttons are present', async () => {
      const hasCreateDpr = await projectActivitiesPage.createDprButton.isVisible().catch(() => false);
      const hasUnlock = await projectActivitiesPage.unlockButton.isVisible().catch(() => false);
      const hasEdit = await projectActivitiesPage.editActivityButton.isVisible().catch(() => false);
      expect(hasCreateDpr || hasUnlock || hasEdit).toBe(true);
    });
  });
});
