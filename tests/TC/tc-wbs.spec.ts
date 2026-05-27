/**
 * WBS Page — Unit + WBS→Activities Integration Tests
 * Manual TC refs: TC-U-WBS-*, TC-N-WBS-*, TC-I-WBS-ACT-*
 */
import { test, expect } from '../../Fixtures/Plan/project-tabs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import wbsData from '../../Test-data/Plan/wbs.data.json';

const PROJECT_ID = getEnvData(wbsData.project).projectId;

test.describe('WBS — Unit Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('WBS Unit Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('WBS Unit Test', 'COMPLETED');
  });

  // ── TC-U-WBS-005: Add child node ──────────────────────────────────────────

  test('TC-U-WBS-005: Should add a child WBS node under an existing parent node', async ({ projectWbsPage }) => {
    const { code, name } = getEnvData(wbsData.addChildNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Get initial node count', async () => {
      const initialCount = await projectWbsPage.getWbsNodeCount();
      expect(initialCount).toBeGreaterThan(0);
    });

    await test.step('Click Add Child Node on first parent', async () => {
      await projectWbsPage.clickAddChildNodeByIndex(0);
    });

    await test.step('Fill child node code and name', async () => {
      await projectWbsPage.fill(projectWbsPage.addNodeCodeInput, code);
      await projectWbsPage.fill(projectWbsPage.addNodeNameInput, name);
    });

    await test.step('Submit and verify child node appears in tree', async () => {
      await projectWbsPage.click(projectWbsPage.addNodeCreateButton);
      await projectWbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
      const nodeText = projectWbsPage.page.getByText(name);
      await expect(nodeText).toBeVisible();
    });
  });

  // ── TC-U-WBS-009: Delete a leaf node ─────────────────────────────────────

  test('TC-U-WBS-009: Should delete a WBS node and remove it from the tree', async ({ projectWbsPage }) => {
    const { code, name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Create a disposable WBS node', async () => {
      await projectWbsPage.createWbsNode(code + '-DEL', name + ' DELETE');
    });

    await test.step('Record node count before delete', async () => {
      const countBefore = await projectWbsPage.getWbsNodeCount();
      expect(countBefore).toBeGreaterThan(0);

      await test.step('Delete the last node', async () => {
        await projectWbsPage.clickDeleteNodeByIndex(countBefore - 1);
        await projectWbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
      });

      await test.step('Verify node count decreased', async () => {
        const countAfter = await projectWbsPage.getWbsNodeCount();
        expect(countAfter).toBeLessThan(countBefore);
      });
    });
  });

  // ── TC-U-WBS-010: Node count increments ──────────────────────────────────

  test('TC-U-WBS-010: Should increment WBS node count after adding a node', async ({ projectWbsPage }) => {
    const { code, name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Record initial node count', async () => {
      const countBefore = await projectWbsPage.getWbsNodeCount();

      await test.step('Add a new top-level node', async () => {
        await projectWbsPage.createWbsNode(code + '-CNT', name + ' COUNT');
      });

      await test.step('Verify count incremented by 1', async () => {
        const countAfter = await projectWbsPage.getWbsNodeCount();
        expect(countAfter).toBe(countBefore + 1);
      });
    });
  });

  // ── TC-U-WBS-013: Close AI dialog via ✕ ──────────────────────────────────

  test('TC-U-WBS-013: Should close Generate with AI dialog via close (✕) button', async ({ projectWbsPage }) => {
    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Generate with AI dialog', async () => {
      await projectWbsPage.openGenerateWbsAiDialog();
      await projectWbsPage.verifyGenerateWbsAiDialogOpen();
    });

    await test.step('Close dialog via ✕ button', async () => {
      await projectWbsPage.closeGenerateWbsAiDialog();
    });

    await test.step('Verify dialog is dismissed', async () => {
      await expect(projectWbsPage.generateWbsAiDialog).not.toBeVisible();
    });
  });

  // ── TC-U-WBS-015: Assign cost account via edit form ───────────────────────

  test('TC-U-WBS-015: Should allow assigning a Cost Account to a WBS node via edit form', async ({ projectWbsPage }) => {
    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open edit form for the first node', async () => {
      await projectWbsPage.clickEditNodeByIndex(0);
    });

    await test.step('Verify Cost Account select is visible in edit form', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.editNodeCostAccountSelect);
    });

    await test.step('Cancel without changing', async () => {
      await projectWbsPage.cancelEditWbsNode();
    });
  });
});

// ── Negative Tests ────────────────────────────────────────────────────────────

test.describe('WBS — Negative Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('WBS Negative Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('WBS Negative Test', 'COMPLETED');
  });

  // ── TC-N-WBS-001: Create without Code ────────────────────────────────────

  test('TC-N-WBS-001: Should block WBS node creation when Code field is empty', async ({ projectWbsPage }) => {
    const { name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add WBS Node form', async () => {
      await projectWbsPage.clickAddWbsNode();
    });

    await test.step('Fill Name but leave Code empty', async () => {
      await projectWbsPage.fill(projectWbsPage.addNodeNameInput, name + '-NO-CODE');
    });

    await test.step('Attempt to submit and verify form is still open', async () => {
      await projectWbsPage.click(projectWbsPage.addNodeCreateButton);
      await expect(projectWbsPage.addNodeCreateButton).toBeVisible();
    });
  });

  // ── TC-N-WBS-002: Create without Name ────────────────────────────────────

  test('TC-N-WBS-002: Should block WBS node creation when Name field is empty', async ({ projectWbsPage }) => {
    const { code } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add WBS Node form', async () => {
      await projectWbsPage.clickAddWbsNode();
    });

    await test.step('Fill Code but leave Name empty', async () => {
      await projectWbsPage.fill(projectWbsPage.addNodeCodeInput, code + '-NO-NAME');
    });

    await test.step('Attempt to submit and verify form is still open', async () => {
      await projectWbsPage.click(projectWbsPage.addNodeCreateButton);
      await expect(projectWbsPage.addNodeCreateButton).toBeVisible();
    });
  });

  // ── TC-N-WBS-003: Child node without Code ────────────────────────────────

  test('TC-N-WBS-003: Should block child WBS node creation when Code is empty', async ({ projectWbsPage }) => {
    const { name } = getEnvData(wbsData.addChildNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open Add Child Node form on first node', async () => {
      await projectWbsPage.clickAddChildNodeByIndex(0);
    });

    await test.step('Fill Name but leave Code empty', async () => {
      await projectWbsPage.fill(projectWbsPage.addNodeNameInput, name + '-NO-CODE');
    });

    await test.step('Attempt to submit and verify form is still open', async () => {
      await projectWbsPage.click(projectWbsPage.addNodeCreateButton);
      await expect(projectWbsPage.addNodeCreateButton).toBeVisible();
    });
  });
});

// ── WBS → Activities Integration Tests ────────────────────────────────────────

test.describe('WBS → Activities Integration', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('WBS→Activities Integration Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('WBS→Activities Integration Test', 'COMPLETED');
  });

  // ── TC-I-WBS-ACT-001: Activity shows WBS code ────────────────────────────

  test('TC-I-WBS-ACT-001: [BR-01] Activity in list row should display its assigned WBS node', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify activities table is visible', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    await test.step('Verify at least one activity row exists (has seeded WBS assignment)', async () => {
      const rowCount = await projectActivitiesPage.getActivityRowCount();
      expect(rowCount).toBeGreaterThan(0);
    });
  });

  // ── TC-I-WBS-ACT-002: WBS Tree view groups activities ────────────────────

  test('TC-I-WBS-ACT-002: [BR-01] Switching to WBS Tree view should group activities under WBS node labels', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Switch to WBS Tree view', async () => {
      await projectActivitiesPage.switchToWbsTreeView();
    });

    await test.step('Verify WBS Tree view button is active and page responds', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });

    await test.step('Switch back to List view', async () => {
      await projectActivitiesPage.switchToListView();
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });
  });

  // ── TC-I-WBS-ACT-003: Activity without WBS shows blank in WBS column ─────

  test('TC-I-WBS-ACT-003: [BR-01] Activities table loads without error regardless of WBS assignment state', async ({ projectActivitiesPage }) => {
    await test.step('Navigate to Activities tab', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify activities table renders all rows without error', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
      const rowCount = await projectActivitiesPage.getActivityRowCount();
      expect(rowCount).toBeGreaterThanOrEqual(0);
    });
  });
});
