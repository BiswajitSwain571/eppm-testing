import { test, expect } from '../../Fixtures/Plan/plan.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const project9 = getEnvData(planData.project9);
const activityData = getEnvData(planData.addActivity);

// Search and row-match by project name since the exact code is environment-specific
const SEARCH_TERM = project9.searchTerm;
const PROJECT_NAME = project9.projectName;

test.describe.serial('Plan — Project 9 (Existing) → Activities Tab → Add Activity E2E', () => {

  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project 009 E2E Add Activity Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project 009 E2E Add Activity Test', 'COMPLETED');
  });

  // ── TC001 — Find existing project9 in the list ────────────────────────────

  test('TC001: Should find Test Project9 in the Projects list by searching its name', async ({ projectsPage }) => {
    await test.step('Navigate to the Projects list', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step(`Search for "${SEARCH_TERM}"`, async () => {
      await projectsPage.searchProject(SEARCH_TERM);
    });

    await test.step('Verify Test Project9 row is visible in the filtered table', async () => {
      await projectsPage.verifyElementVisible(projectsPage.getProjectRowByCode(PROJECT_NAME));
    });
  });

  // ── TC002 — Open project9 ─────────────────────────────────────────────────

  test('TC002: Should open Test Project9 by clicking its row in the Projects list', async ({ projectsPage, page }) => {
    await test.step('Navigate to Projects list and search for project9', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(SEARCH_TERM);
    });

    await test.step('Click the Test Project9 row', async () => {
      await projectsPage.clickProjectByCode(PROJECT_NAME);
    });

    await test.step('Verify the URL has navigated into the project detail page', async () => {
      await expect(page).toHaveURL(/.*\/projects\/.+/);
    });
  });

  // ── TC003 — Activities tab visible on project9 ───────────────────────────

  test('TC003: Should display the Activities tab on the Test Project9 detail page', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to Projects list and open Test Project9', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(SEARCH_TERM);
      await projectsPage.clickProjectByCode(PROJECT_NAME);
    });

    await test.step('Verify the Activities tab button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTab);
    });
  });

  // ── TC004 — Click Activities tab on project9 ─────────────────────────────

  test('TC004: Should navigate to the Activities tab on Test Project9', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to Projects list and open Test Project9', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(SEARCH_TERM);
      await projectsPage.clickProjectByCode(PROJECT_NAME);
    });

    await test.step('Click the Activities tab', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.activitiesTab);
      await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify the Activities tab is active', async () => {
      await projectActivitiesPage.verifyActivitiesTabActive();
    });
  });

  // ── TC005 — Activities table and toolbar visible ──────────────────────────

  test('TC005: Should display the activities table and toolbar on the Activities tab', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to Test Project9 and open Activities tab', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(SEARCH_TERM);
      await projectsPage.clickProjectByCode(PROJECT_NAME);
      await projectActivitiesPage.click(projectActivitiesPage.activitiesTab);
      await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify the activities table is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    await test.step('Verify the Add Activity button is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.addActivityButton);
    });
  });

  // ── TC006 — Open Add Activity form ───────────────────────────────────────

  test('TC006: Should open the Add Activity form when the New Activity button is clicked', async ({ projectsPage, projectActivitiesPage, page }) => {
    await test.step('Navigate to Test Project9 and open Activities tab', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(SEARCH_TERM);
      await projectsPage.clickProjectByCode(PROJECT_NAME);
      await projectActivitiesPage.click(projectActivitiesPage.activitiesTab);
      await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Click the Add Activity / New Activity button', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.addActivityButton);
      await page.waitForTimeout(800);
    });

    await test.step('Verify the activity form panel or dialog appeared', async () => {
      const formPanel = page.locator('[role="dialog"], aside, form, [class*="panel"], [class*="drawer"], [class*="modal"]');
      await expect(formPanel.first()).toBeVisible({ timeout: 5000 });
    });
  });

  // ── TC007 — Fill and submit Add Activity form (E2E core) ──────────────────

  test('TC007: Should fill the Add Activity form and save a new activity on Test Project9', async ({ projectsPage, projectActivitiesPage, page }) => {
    const uniqueSuffix = Date.now().toString().slice(-5);
    const activityCode = `${activityData.activityCode}-${uniqueSuffix}`;
    const activityName = `${activityData.activityName} ${uniqueSuffix}`;

    await test.step('Navigate to Test Project9 and open Activities tab', async () => {
      await projectsPage.navigateToProjects();
      await projectsPage.searchProject(SEARCH_TERM);
      await projectsPage.clickProjectByCode(PROJECT_NAME);
      await projectActivitiesPage.click(projectActivitiesPage.activitiesTab);
      await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Click the Add Activity / New Activity button', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.addActivityButton);
      await page.waitForTimeout(800);
    });

    await test.step('Fill the activity code field', async () => {
      const codeInput = page.locator(
        'input[name="code"], input[name="activityCode"], input[placeholder*="code" i], input[placeholder*="ID" i]',
      ).first();
      const codeInputVisible = await codeInput.isVisible({ timeout: 3000 }).catch(() => false);
      if (codeInputVisible) {
        await codeInput.fill(activityCode);
      }
    });

    await test.step('Fill the activity name field', async () => {
      const nameInput = page.locator(
        'input[name="name"], input[name="activityName"], input[placeholder*="name" i], input[placeholder*="title" i]',
      ).first();
      await expect(nameInput).toBeVisible({ timeout: 5000 });
      await nameInput.fill(activityName);
    });

    await test.step('Select a WBS node (required field)', async () => {
      // WBS Node is a combobox button — click it, then pick the first available option
      const wbsButton = page.locator(
        'button:has-text("Search WBS"), [placeholder*="WBS" i]',
      ).first();
      const wbsVisible = await wbsButton.isVisible({ timeout: 3000 }).catch(() => false);
      if (wbsVisible) {
        await wbsButton.click();
        await page.waitForTimeout(600);
        const option = page.locator('[role="option"], li[role="option"], ul li').first();
        const optionVisible = await option.isVisible({ timeout: 5000 }).catch(() => false);
        if (optionVisible) await option.click();
        await page.waitForTimeout(400);
      }
    });

    await test.step('Fill the activity start date', async () => {
      const startDateInput = page.locator(
        'input[name="plannedStartDate"], input[name="startDate"], input[name="start"]',
      ).first();
      const startVisible = await startDateInput.isVisible({ timeout: 3000 }).catch(() => false);
      if (startVisible) {
        await startDateInput.fill(activityData.startDate);
      }
    });

    await test.step('Fill the activity finish date', async () => {
      const finishDateInput = page.locator(
        'input[name="plannedFinishDate"], input[name="finishDate"], input[name="finish"]',
      ).first();
      const finishVisible = await finishDateInput.isVisible({ timeout: 3000 }).catch(() => false);
      if (finishVisible) {
        await finishDateInput.fill(activityData.finishDate);
      }
    });

    await test.step('Submit the Add Activity form', async () => {
      await page.getByRole('button', { name: 'Create Activity' }).click();
      await page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify the new activity row is visible in the activities table', async () => {
      const activityRow = page.locator('table tbody tr').filter({ hasText: activityName });
      await expect(activityRow.first()).toBeVisible({ timeout: 10000 });
    });

    Logger.info(`Added activity: ${activityName} (${activityCode}) to project ${PROJECT_NAME}`);
  });

  // ── TC008 — Full E2E summary ──────────────────────────────────────────────

  test('TC008: Should complete the full E2E flow — open Test Project9, navigate to Activities tab, verify all elements', async ({ projectsPage, projectActivitiesPage }) => {
    await test.step('Navigate to Projects list', async () => {
      await projectsPage.navigateToProjects();
    });

    await test.step(`Search for Test Project9 by name "${SEARCH_TERM}"`, async () => {
      await projectsPage.searchProject(SEARCH_TERM);
      await projectsPage.verifyElementVisible(projectsPage.getProjectRowByCode(PROJECT_NAME));
    });

    await test.step('Open Test Project9', async () => {
      await projectsPage.clickProjectByCode(PROJECT_NAME);
    });

    await test.step('Click the Activities tab', async () => {
      await projectActivitiesPage.click(projectActivitiesPage.activitiesTab);
      await projectActivitiesPage.page.waitForLoadState('networkidle', { timeout: 15000 });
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

    await test.step('Verify project name is displayed in the page heading', async () => {
      const projectHeading = projectActivitiesPage.page.getByRole('heading', { name: PROJECT_NAME });
      await expect(projectHeading).toBeVisible();
    });

    await test.step('Verify project code is displayed below the heading', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.projectCode);
      await projectActivitiesPage.verifyText(projectActivitiesPage.projectCode, project9.projectCode);
    });
  });

});
