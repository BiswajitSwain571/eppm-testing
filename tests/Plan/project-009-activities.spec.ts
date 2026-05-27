import { test, expect } from '../../Fixtures/Plan/plan.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

// ── Shared state across the serial describe block ─────────────────────────────
// createdProjectCode is set by TC001 (create) and used by all subsequent tests.
// TC016 (cleanup) deletes the project using this same code.
let createdProjectCode: string;

const formDefaults = getEnvData(planData.newProjectForm);

// ── Reusable helper — navigate into the created project's Activities tab ───────
async function goToActivitiesTab(
  projectsPage: InstanceType<typeof import('../../Pages/Plan/projects.page').ProjectsPage>,
  projectActivitiesPage: InstanceType<typeof import('../../Pages/Plan/project-activities.page').ProjectActivitiesPage>,
): Promise<void> {
  await projectsPage.navigateToProjects();
  await projectsPage.searchProject(createdProjectCode);
  await projectsPage.clickProjectByCode(createdProjectCode);
  await projectActivitiesPage.click(projectActivitiesPage.activitiesTab);
  await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ── test.describe.serial ensures tests run in order and share the variable ─────
test.describe.serial('Plan — Create Project → Activities Tab → Cleanup', () => {

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project 009 Activities Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project 009 Activities Test', 'COMPLETED');
  });

  // ── TC001 — Create project ────────────────────────────────────────────────

  test('TC001: Should create a new project and store its code for subsequent tests', async ({ projectsPage, page }) => {
    // Generate a unique code — keep it short to stay within server length limits
    const uniqueSuffix = Date.now().toString().slice(-6);
    createdProjectCode = `AT09-${uniqueSuffix}`;
    const projectName  = `Auto Test 009 ${uniqueSuffix}`;

    await test.step('Navigate to the New Project form', async () => {
      await projectsPage.navigateToNewProject();
    });

    await test.step('Fill in the new project form with generated code and name', async () => {
      await projectsPage.fillNewProjectForm({
        code:        createdProjectCode,
        name:        projectName,
        description: formDefaults.description,
        epsNode:     formDefaults.epsNode,
        obsNode:     formDefaults.obsNode,
        priority:    formDefaults.priority,
        calendar:    formDefaults.calendar,
        startDate:   formDefaults.startDate,
        finishDate:  formDefaults.finishDate,
        status:      formDefaults.status,
      });
    });

    await test.step('Submit the new project form', async () => {
      await projectsPage.submitNewProjectForm();
    });

    await test.step('Verify the app navigated away from /projects/new after creation', async () => {
      await expect(page).not.toHaveURL(/.*\/projects\/new/, { timeout: 10000 });
    });

    Logger.info(`Created project with code: ${createdProjectCode}`);
  });

  // ── TC002 — Projects list: find created project ───────────────────────────

  test('TC002: Should find the created project in the Projects list by searching its code', async ({ projectsPage }) => {
    await test.step('Navigate to the Projects list', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step(`Search for "${createdProjectCode}"`, async () => {
      await projectsPage.searchProject(createdProjectCode);
    });

    await test.step('Verify the created project row is visible in the filtered table', async () => {
      await projectsPage.verifyElementVisible(projectsPage.getProjectRowByCode(createdProjectCode));
    });
  });

  // ── TC003 — Open project ──────────────────────────────────────────────────

  test('TC003: Should open the created project by clicking its row in the Projects list', async ({ projectsPage, page }) => {
    await test.step('Navigate to Projects list and search for the project', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(createdProjectCode);
    });

    await test.step('Click the project row', async () => {
      await projectsPage.clickProjectByCode(createdProjectCode);
    });

    await test.step('Verify the URL has navigated into the project detail page', async () => {
      await expect(page).toHaveURL(/.*\/projects\/.+/);
    });
  });

  // ── TC004 — Activities tab visible ───────────────────────────────────────

  test('TC004: Should show the Activities tab on the created project detail page', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to Projects list and open the created project', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(createdProjectCode);
      await projectsPage.clickProjectByCode(createdProjectCode);
    });

    await test.step('Verify the Activities tab button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTab);
    });
  });

  // ── TC005 — Click Activities tab ─────────────────────────────────────────

  test('TC005: Should navigate to the Activities tab and mark it as active', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Open the created project and click Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the Activities tab is active', async () => {
      await projectActivitiesPage.verifyActivitiesTabActive();
    });
  });

  // ── TC006 — Activities table visible ─────────────────────────────────────

  test('TC006: Should display the activities table on the Activities tab', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the activities table is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });
  });

  // ── TC007 — Add Activity button ───────────────────────────────────────────

  test('TC007: Should display the Add Activity button on the Activities tab', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the Add Activity button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.addActivityButton);
    });
  });

  // ── TC008 — Import button ─────────────────────────────────────────────────

  test('TC008: Should display the Import button on the Activities tab', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the Import button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.importButton);
    });
  });

  // ── TC009 — Search input visible ──────────────────────────────────────────

  test('TC009: Should display the search input on the Activities tab', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the search input is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.searchInput);
    });
  });

  // ── TC010 — Project code displayed ───────────────────────────────────────

  test('TC010: Should display the created project code on the Activities tab', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the project code element is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.projectCode);
    });

    await test.step(`Verify the project code text matches "${createdProjectCode}"`, async () => {
      await projectActivitiesPage.verifyText(projectActivitiesPage.projectCode, createdProjectCode);
    });
  });

  // ── TC011 — Row count (empty new project) ────────────────────────────────

  test('TC011: Should show zero activity rows for a freshly created project', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify the activity row count is zero (new project has no activities yet)', async () => {
      const rowCount = await projectActivitiesPage.getActivityRowCount();
      expect(rowCount).toBe(0);
    });
  });

  // ── TC012 — Search filter ─────────────────────────────────────────────────

  test('TC012: Should accept a search term in the activities search input', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Type a search term in the search input', async () => {
      await projectActivitiesPage.fill(projectActivitiesPage.searchInput, 'Activity');
      await projectActivitiesPage.page.waitForTimeout(500);
    });

    await test.step('Verify the search input contains the typed value', async () => {
      await expect(projectActivitiesPage.searchInput).toHaveValue('Activity');
    });
  });

  // ── TC013 — Clear search ──────────────────────────────────────────────────

  test('TC013: Should clear the activities search input', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Type a search term to populate the input', async () => {
      await projectActivitiesPage.fill(projectActivitiesPage.searchInput, 'Activity');
      await projectActivitiesPage.page.waitForTimeout(500);
    });

    await test.step('Clear the search input', async () => {
      await projectActivitiesPage.searchInput.clear();
      await projectActivitiesPage.page.waitForTimeout(500);
    });

    await test.step('Verify the search input is empty', async () => {
      await expect(projectActivitiesPage.searchInput).toHaveValue('');
    });
  });

  // ── TC014 — Add Activity form opens ──────────────────────────────────────

  test('TC014: Should open a form or panel when Add Activity is clicked', async ({ projectsPage, projectActivitiesPage, page }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Click the Add Activity button', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.addActivityButton);
      await page.waitForTimeout(500);
    });

    await test.step('Verify a dialog, form, or slide-in panel appeared', async () => {
      const dialog = page.locator('[role="dialog"], aside, form, [class*="panel"], [class*="drawer"], [class*="modal"]');
      await expect(dialog.first()).toBeVisible({ timeout: 5000 });
    });
  });

  // ── TC015 — Full E2E summary ──────────────────────────────────────────────

  test('TC015: Should verify all Activities tab elements are present on the created project', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to the created project Activities tab', async () => {
      await goToActivitiesTab(projectsPage, projectActivitiesPage);
    });

    await test.step('Verify Activities tab is active', async () => {
      await projectActivitiesPage.verifyActivitiesTabActive();
    });

    await test.step('Verify activities table is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    await test.step('Verify Add Activity button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.addActivityButton);
    });

    await test.step('Verify Import button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.importButton);
    });

    await test.step('Verify search input is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.searchInput);
    });

    await test.step('Verify project name heading is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.projectName);
    });
  });

  // ── TC016 — CLEANUP: Delete created project ───────────────────────────────

  test('TC016: Cleanup — Should delete the created project from the Projects list', async ({ projectsPage }) => {
    await test.step(`Navigate to Projects list and search for "${createdProjectCode}"`, async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(createdProjectCode);
    });

    await test.step('Verify the project row is visible before deletion', async () => {
      await projectsPage.verifyElementVisible(projectsPage.getProjectRowByCode(createdProjectCode));
    });

    await test.step(`Delete project "${createdProjectCode}"`, async () => {
      await projectsPage.deleteProjectByCode(createdProjectCode);
    });

    await test.step('Verify the deleted project no longer appears in the Projects list', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(createdProjectCode);
      await projectsPage.page.waitForTimeout(1000);
      const rowCount = await projectsPage.getProjectRowByCode(createdProjectCode).count();
      expect(rowCount).toBe(0);
    });

    Logger.info(`Deleted project: ${createdProjectCode}`);
  });

});
