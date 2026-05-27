import { test, expect } from '../../Fixtures/Plan/tasks.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

test.describe('Plan — Tasks', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Tasks Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Tasks Test', 'COMPLETED');
  });

  test('TC001: TSK-POS-001: Should navigate to Tasks page and display a list of tasks', async ({ tasksPage, page }) => {
    await test.step('Navigate to Tasks page', async () => {
      await tasksPage.navigateToTasks();
    });

    await test.step('Verify page body loads', async () => {
      await expect(page.locator('body')).toBeVisible();
      await expect(page).toHaveURL(/task/i);
    });
  });

  test('TC002: TSK-POS-002: Should create a new task with valid data', async () => {
    test.fixme();
    // TODO: Click New Task, fill title/description/assignee/due date, save and verify task appears
  });

  test('TC003: TSK-POS-003: Should edit an existing task\'s details', async () => {
    test.fixme();
    // TODO: Open a task, edit title or description, save and verify updated values are shown
  });

  test('TC004: TSK-POS-004: Should change a task\'s status', async () => {
    test.fixme();
    // TODO: Select a different status (e.g. In Progress → Done), save, verify status updates
  });

  test('TC005: TSK-POS-005: Should assign a task to a user', async () => {
    test.fixme();
    // TODO: Open task, select an assignee from the dropdown, save, verify assignee name is shown
  });

  test('TC006: TSK-POS-006: Should set a due date on a task', async () => {
    test.fixme();
    // TODO: Open task, pick a due date, save, verify due date is displayed on the task row
  });

  test('TC007: TSK-POS-007: Should add a comment to a task', async () => {
    test.fixme();
    // TODO: Open task, type a comment, post it, verify comment appears in the task thread
  });

  test('TC008: TSK-POS-008: Should delete a task and remove it from the list', async () => {
    test.fixme();
    // TODO: Delete an existing task, verify it is no longer in the task list
  });

  test('TC009: TSK-NEG-009: Should prevent creating a task without a title', async () => {
    test.fixme();
    // TODO: Submit new task form with empty title, verify required-field validation error
  });

  test('TC010: TSK-NEG-010: Should warn or reject a due date set in the past', async () => {
    test.fixme();
    // TODO: Set due date to yesterday, verify warning or validation error
  });

  test('TC011: TSK-NEG-011: Should prevent assigning a task to an inactive user', async () => {
    test.fixme();
    // TODO: Try to assign to a deactivated user, verify they are excluded from assignee options
  });

  test('TC012: TSK-NEG-012: Should not execute XSS injected in the task title', async ({ tasksPage, page }) => {
    await test.step('Navigate to Tasks page', async () => {
      await tasksPage.navigateToTasks();
    });

    await test.step('Attempt to create task with XSS payload in title', async () => {
      test.fixme();
      // TODO: Enter <script>alert('xss')</script> as task title, submit, verify no alert fires
    });
  });

  test('TC013: TSK-INT-013: Should notify the assignee when a task is assigned to them', async () => {
    test.fixme();
    // TODO: Assign task to user A, verify user A receives a notification
  });

  test('TC014: TSK-INT-014: Should reflect task status update on the project board', async () => {
    test.fixme();
    // TODO: Change task status, navigate to the project board and verify the column reflects the update
  });

  test('TC015: TSK-INT-015: Should include completed tasks in the project reports', async () => {
    test.fixme();
    // TODO: Complete a task, generate a project report, verify the completed task count is accurate
  });

  test('TC016: TSK-INT-016: Should display the task due date on the dashboard', async () => {
    test.fixme();
    // TODO: Create a task with a due date, navigate to the dashboard, verify the due date appears
  });
});
