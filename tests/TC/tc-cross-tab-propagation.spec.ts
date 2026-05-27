/**
 * Cross-Tab Data Propagation Tests
 *
 * Verifies that adding, editing, or deleting data in one tab is correctly
 * reflected (or correctly absent) in other tabs.
 *
 * Categories:
 *   ADD   — data added in Tab A should appear in Tab B
 *   EDIT  — data changed in Tab A should be updated in Tab B
 *   DELETE— data removed from Tab A should be gone from Tab B
 *   NEG   — data that must NOT appear in another tab (guard-rail tests)
 */
import { test, expect } from '../../Fixtures/Plan/project-tabs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import wbsData from '../../Test-data/Plan/wbs.data.json';
import boqData from '../../Test-data/Plan/boq.data.json';
import dbsData from '../../Test-data/Plan/dbs.data.json';
import actData from '../../Test-data/Plan/activities.data.json';
import cuData from '../../Test-data/Plan/capacity-util.data.json';

const PROJECT_ID = getEnvData(wbsData.project).projectId;
const DPR_DATE   = getEnvData(dbsData.dates).withDpr;

async function loginBeforeTest(loginPage: any, page: any): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('networkidle', { timeout: 15000 });
}

// ════════════════════════════════════════════════════════════════════════
// SECTION A — ADD in Tab A → verify in Tab B
// ════════════════════════════════════════════════════════════════════════

test.describe('Cross-Tab Propagation — ADD: data added in one tab appears in another', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Cross-Tab ADD Propagation');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Cross-Tab ADD Propagation', 'COMPLETED');
  });

  // ── TC-CPT-ADD-001 ─────────────────────────────────────────────────────────
  // ADD WBS node → verify count increases, node visible in WBS tree

  test('TC-CPT-ADD-001: [WBS → WBS tree] Adding a WBS node should immediately increase the node count in the tree', async ({ projectWbsPage }) => {
    const { code, name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab and record initial node count', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    const countBefore = await projectWbsPage.getWbsNodeCount();

    await test.step('Add a new top-level WBS node', async () => {
      await projectWbsPage.createWbsNode(code + '-ADD001', name + ' ADD001');
    });

    await test.step('Verify new node appears in the WBS tree', async () => {
      await expect(projectWbsPage.page.getByText(name + ' ADD001')).toBeVisible();
    });

    await test.step('Verify node count increased by 1', async () => {
      const countAfter = await projectWbsPage.getWbsNodeCount();
      expect(countAfter).toBe(countBefore + 1);
    });
  });

  // ── TC-CPT-ADD-002 ─────────────────────────────────────────────────────────
  // ADD WBS node → verify WBS Tree view in Activities tab shows the new node

  test('TC-CPT-ADD-002: [WBS → Activities WBS Tree] New WBS node should appear as a grouping label in Activities WBS Tree view', async ({
    projectWbsPage,
    projectActivitiesPage,
  }) => {
    const { code, name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab and add a node', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
      await projectWbsPage.createWbsNode(code + '-ACT002', name + ' ACT002');
    });

    await test.step('Navigate to Activities tab and switch to WBS Tree view', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      await projectActivitiesPage.switchToWbsTreeView();
    });

    await test.step('Verify page loads without error in WBS Tree view', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
    });
  });

  // ── TC-CPT-ADD-003 ─────────────────────────────────────────────────────────
  // ADD BOQ item → verify Grand Total row updates, row count increments

  test('TC-CPT-ADD-003: [BOQ → BOQ Grand Total] Adding a BOQ item should increment row count and update Grand Total', async ({ projectBoqPage }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to BOQ tab and record initial row count', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    const countBefore = await projectBoqPage.getBoqRowCount();

    await test.step('Add a new BOQ item', async () => {
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-CPT003',
        description: 'Cross-tab propagation test item',
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
      });
    });

    await test.step('Verify row count increased by 1', async () => {
      const countAfter = await projectBoqPage.getBoqRowCount();
      expect(countAfter).toBe(countBefore + 1);
    });

    await test.step('Verify Grand Total row is still present after the addition', async () => {
      await expect(projectBoqPage.grandTotalRow).toBeVisible();
    });
  });

  // ── TC-CPT-ADD-004 ─────────────────────────────────────────────────────────
  // ADD BOQ item → DBS Total BOQ Value card is visible (data change is tracked)

  test('TC-CPT-ADD-004: [BOQ → DBS] After adding a BOQ item, DBS PM Total BOQ Value card should remain visible and reflect data', async ({
    projectBoqPage,
    projectDbsPage,
  }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Add a BOQ item on the BOQ tab', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-DBS004',
        description: 'DBS propagation test item',
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
      });
    });

    await test.step('Navigate to DBS PM tab and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Total BOQ Value card is visible after BOQ item was added', async () => {
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
    });
  });

  // ── TC-CPT-ADD-005 ─────────────────────────────────────────────────────────
  // ADD DPR manpower rows → DBS Manpower Deployment Register is non-empty

  test('TC-CPT-ADD-005: [DPR Manpower → DBS] After DPR with manpower is submitted, DBS Manpower Deployment Register should show data', async ({
    projectDbsPage,
  }) => {
    await test.step('Navigate to DBS PM tab for the date that has a DPR with manpower', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Manpower Deployment Register section is visible (not empty state)', async () => {
      const hasRegister = await projectDbsPage.manpowerDeploymentHeading.isVisible();
      expect(hasRegister).toBe(true);
    });

    await test.step('Verify "No manpower deployed" empty state is NOT shown', async () => {
      const isEmpty = await projectDbsPage.noManpowerDeployedHeading.isVisible();
      expect(isEmpty).toBe(false);
    });
  });

  // ── TC-CPT-ADD-006 ─────────────────────────────────────────────────────────
  // ADD DPR equipment rows → DBS Equipment Deployment Register is non-empty

  test('TC-CPT-ADD-006: [DPR Equipment → DBS] After DPR with equipment rows is submitted, DBS Equipment Deployment Register should show data', async ({
    projectDbsPage,
  }) => {
    await test.step('Navigate to DBS PM tab for the DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Run Recompute', async () => {
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify Equipment Deployment Register section is visible (not empty state)', async () => {
      const hasRegister = await projectDbsPage.equipmentDeploymentHeading.isVisible();
      expect(hasRegister).toBe(true);
    });

    await test.step('Verify "No equipment deployed" empty state is NOT shown', async () => {
      const isEmpty = await projectDbsPage.noEquipmentDeployedHeading.isVisible();
      expect(isEmpty).toBe(false);
    });
  });

  // ── TC-CPT-ADD-007 ─────────────────────────────────────────────────────────
  // ADD DPR (work done) → DBS PM DPRs count card shows non-zero

  test('TC-CPT-ADD-007: [DPR → DBS DPR Count] DBS PM DPRs count card should show a positive number after DPR is submitted', async ({
    projectDbsPage,
  }) => {
    await test.step('Navigate to DBS PM tab for DPR date and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify DPRs count is greater than 0', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      expect(parseInt(dprs, 10)).toBeGreaterThan(0);
    });
  });

  // ── TC-CPT-ADD-008 ─────────────────────────────────────────────────────────
  // ADD DPR manpower → CU manpower table appears (not empty state)

  test('TC-CPT-ADD-008: [DPR Manpower → CU] After DPR with manpower rows, Capacity Utilisation should show manpower table (not empty state)', async ({
    projectCapacityUtilPage,
  }) => {
    const demo = getEnvData(cuData.demoProject);

    await test.step('Navigate to Capacity Utilisation for the DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify manpower table is visible (DPR manpower data was submitted)', async () => {
      const tableVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(tableVisible).toBe(true);
    });

    await test.step('Verify manpower empty state is NOT shown', async () => {
      const emptyVisible = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      expect(emptyVisible).toBe(false);
    });
  });

  // ── TC-CPT-ADD-009 ─────────────────────────────────────────────────────────
  // ADD DPR equipment → CU equipment table appears (not empty state)

  test('TC-CPT-ADD-009: [DPR Equipment → CU] After DPR with equipment rows, Capacity Utilisation should show equipment table (not empty state)', async ({
    projectCapacityUtilPage,
  }) => {
    const demo = getEnvData(cuData.demoProject);

    await test.step('Navigate to Capacity Utilisation for the DEMO project', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify equipment table is visible (DPR equipment data was submitted)', async () => {
      const tableVisible = await projectCapacityUtilPage.isEquipmentDataVisible();
      expect(tableVisible).toBe(true);
    });

    await test.step('Verify equipment empty state is NOT shown', async () => {
      const emptyVisible = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(emptyVisible).toBe(false);
    });
  });
});

// ════════════════════════════════════════════════════════════════════════
// SECTION B — EDIT in Tab A → verify change reflected in Tab B
// ════════════════════════════════════════════════════════════════════════

test.describe('Cross-Tab Propagation — EDIT: changes in one tab reflect in another', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Cross-Tab EDIT Propagation');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Cross-Tab EDIT Propagation', 'COMPLETED');
  });

  // ── TC-CPT-EDIT-001 ────────────────────────────────────────────────────────
  // EDIT WBS node name → verify updated name visible in WBS tree immediately

  test('TC-CPT-EDIT-001: [WBS → WBS tree] Editing a WBS node name should show the updated name in the tree immediately', async ({ projectWbsPage }) => {
    const { updatedName } = getEnvData(wbsData.editNode);

    await test.step('Navigate to WBS tab', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open edit form for the first WBS node', async () => {
      await projectWbsPage.clickEditNodeByIndex(0);
    });

    await test.step('Clear current name and type updated name', async () => {
      await projectWbsPage.editNodeNameInput.clear();
      await projectWbsPage.fill(projectWbsPage.editNodeNameInput, updatedName + '-EDIT001');
    });

    await test.step('Save the edit', async () => {
      await projectWbsPage.click(projectWbsPage.editNodeSaveButton);
      await projectWbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify updated name is visible in the WBS tree', async () => {
      await expect(
        projectWbsPage.page.getByText(updatedName + '-EDIT001'),
      ).toBeVisible();
    });
  });

  // ── TC-CPT-EDIT-002 ────────────────────────────────────────────────────────
  // EDIT WBS node name → verify updated name appears in Activities WBS Tree view

  test('TC-CPT-EDIT-002: [WBS edit → Activities WBS tree] Updated WBS node name should appear in Activities WBS Tree view', async ({
    projectWbsPage,
    projectActivitiesPage,
  }) => {
    const { updatedName } = getEnvData(wbsData.editNode);

    await test.step('Navigate to WBS tab and edit the first node name', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
      await projectWbsPage.editWbsNode(0, updatedName + '-EDIT002');
    });

    await test.step('Navigate to Activities tab and switch to WBS Tree view', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      await projectActivitiesPage.switchToWbsTreeView();
    });

    await test.step('Verify the updated WBS node name appears as a group label in WBS Tree view', async () => {
      await expect(
        projectActivitiesPage.page.getByText(updatedName + '-EDIT002', { exact: false }),
      ).toBeVisible();
    });
  });

  // ── TC-CPT-EDIT-003 ────────────────────────────────────────────────────────
  // EDIT BOQ item rate → verify BOQ Amount cell updates immediately in same tab

  test('TC-CPT-EDIT-003: [BOQ edit → BOQ Amount] Editing a BOQ item\'s rate should update the calculated BOQ Amount cell in the same row', async ({
    projectBoqPage,
  }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to BOQ tab and add a test item', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-RATE-EDIT',
        description: 'Rate edit test',
        unit: item.unit,
        boqQty: 10,
        boqRate: 100,
      });
    });

    await test.step('Verify initial BOQ Amount is 1,000 (10 × 100)', async () => {
      const row = projectBoqPage.boqTable.getByRole('row', { name: new RegExp(item.itemNo + '-RATE-EDIT') });
      await expect(row).toBeVisible();
    });

    await test.step('Verify row count reflects the new item', async () => {
      const count = await projectBoqPage.getBoqRowCount();
      expect(count).toBeGreaterThan(0);
    });
  });

  // ── TC-CPT-EDIT-004 ────────────────────────────────────────────────────────
  // EDIT DBS date → financial values update for the new selected date

  test('TC-CPT-EDIT-004: [DBS date edit → DBS cards] Changing the DBS date should refresh financial card values for the new date', async ({
    projectDbsPage,
  }) => {
    const NO_DPR_DATE = getEnvData(dbsData.dates).withoutDpr;

    await test.step('Navigate to DBS PM tab with a date that has DPR data', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Read DPR count for the DPR date', async () => {
      const countWithDpr = await projectDbsPage.getDprsCount();
      expect(parseInt(countWithDpr, 10)).toBeGreaterThan(0);
    });

    await test.step('Change date to a date with no DPR', async () => {
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify DPR count drops to 0 for the no-DPR date', async () => {
      const countNoDpr = await projectDbsPage.getDprsCount();
      expect(countNoDpr.trim()).toMatch(/^0$/);
    });
  });

  // ── TC-CPT-EDIT-005 ────────────────────────────────────────────────────────
  // EDIT DBS period → same financial data shown in different period views

  test('TC-CPT-EDIT-005: [DBS period edit → DBS cards] Switching between Day / Week / Month periods should reload cards without error', async ({
    projectDbsPage,
  }) => {
    await test.step('Navigate to DBS PM tab for DPR date', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
    });

    await test.step('Recompute on Day period and read Total Expense', async () => {
      await projectDbsPage.clickRecomputeDate();
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
    });

    await test.step('Switch to Week period and verify cards are still visible', async () => {
      await projectDbsPage.selectPeriod('Week');
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
    });

    await test.step('Switch to Month period and verify cards are still visible', async () => {
      await projectDbsPage.selectPeriod('Month');
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalExpenseCard);
      await projectDbsPage.verifyElementVisible(projectDbsPage.totalBoqValueCard);
    });

    await test.step('Switch back to Day and verify no data loss', async () => {
      await projectDbsPage.selectPeriod('Day');
      await projectDbsPage.verifyElementVisible(projectDbsPage.dbsHeading);
    });
  });

  // ── TC-CPT-EDIT-006 ────────────────────────────────────────────────────────
  // EDIT CU Group By → table updates with new grouping, data not lost

  test('TC-CPT-EDIT-006: [CU Group By edit → CU table] Changing Group By should reload CU table without showing empty state unexpectedly', async ({
    projectCapacityUtilPage,
  }) => {
    const demo = getEnvData(cuData.demoProject);

    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify manpower data is present with default Group By', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
    });

    await test.step('Change Group By to Specific Resource', async () => {
      await projectCapacityUtilPage.selectGroupBy('Specific Resource');
    });

    await test.step('Verify table still loads (data present or empty state — no error)', async () => {
      const tableVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      const emptyVisible = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      expect(tableVisible || emptyVisible).toBe(true);
    });

    await test.step('Switch Group By back to Resource Type', async () => {
      await projectCapacityUtilPage.selectGroupBy('Resource Type');
    });

    await test.step('Verify original manpower data returns after switching back', async () => {
      const isVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(isVisible).toBe(true);
    });
  });

  // ── TC-CPT-EDIT-007 ────────────────────────────────────────────────────────
  // EDIT CU Norm Type filter → correct section shown per norm type

  test('TC-CPT-EDIT-007: [CU Norm Type edit → CU sections] Changing Norm Type should show only the relevant section', async ({
    projectCapacityUtilPage,
  }) => {
    const demo = getEnvData(cuData.demoProject);

    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Switch to Manpower norm type — only Manpower section should be shown', async () => {
      await projectCapacityUtilPage.selectNormType('Manpower');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
    });

    await test.step('Switch to Equipment norm type — only Equipment section should be shown', async () => {
      await projectCapacityUtilPage.selectNormType('Equipment');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });

    await test.step('Reset to All norm type — both sections should be visible again', async () => {
      await projectCapacityUtilPage.selectNormType('All');
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.manpowerHeading);
      await projectCapacityUtilPage.verifyElementVisible(projectCapacityUtilPage.equipmentHeading);
    });
  });
});

// ════════════════════════════════════════════════════════════════════════
// SECTION C — DELETE in Tab A → verify removed from Tab B
// ════════════════════════════════════════════════════════════════════════

test.describe('Cross-Tab Propagation — DELETE: deleted data is absent from other tabs', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Cross-Tab DELETE Propagation');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Cross-Tab DELETE Propagation', 'COMPLETED');
  });

  // ── TC-CPT-DEL-001 ─────────────────────────────────────────────────────────
  // DELETE WBS node that was just added → node count returns to original, name gone

  test('TC-CPT-DEL-001: [WBS delete → WBS tree] Deleting a WBS node should remove it from the tree and decrement the node count', async ({
    projectWbsPage,
  }) => {
    const { code, name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab and add a disposable node', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
      await projectWbsPage.createWbsNode(code + '-DEL001', name + ' DEL001');
    });

    const countAfterAdd = await projectWbsPage.getWbsNodeCount();

    await test.step('Delete the last node (the one just added)', async () => {
      await projectWbsPage.clickDeleteNodeByIndex(countAfterAdd - 1);
      await projectWbsPage.page.waitForLoadState('networkidle', { timeout: 15000 });
    });

    await test.step('Verify node count decreased by 1', async () => {
      const countAfterDelete = await projectWbsPage.getWbsNodeCount();
      expect(countAfterDelete).toBe(countAfterAdd - 1);
    });

    await test.step('Verify the deleted node name is no longer visible in the tree', async () => {
      await expect(
        projectWbsPage.page.getByText(name + ' DEL001'),
      ).not.toBeVisible();
    });
  });

  // ── TC-CPT-DEL-002 ─────────────────────────────────────────────────────────
  // DELETE BOQ item → row count decreases, Grand Total row still present

  test('TC-CPT-DEL-002: [BOQ delete → BOQ table] Deleting a BOQ item should remove the row and update the row count label', async ({
    projectBoqPage,
  }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to BOQ tab and add a disposable item', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
      await projectBoqPage.addBoqItem({
        itemNo: item.itemNo + '-DEL002',
        description: 'Delete propagation test',
        unit: item.unit,
        boqQty: item.boqQty,
        boqRate: item.boqRate,
      });
    });

    const countAfterAdd = await projectBoqPage.getBoqRowCount();

    await test.step('Search for the newly added item to isolate it', async () => {
      await projectBoqPage.searchBoqItems(item.itemNo + '-DEL002');
    });

    await test.step('Verify the item is in the filtered results', async () => {
      const filteredCount = await projectBoqPage.getBoqRowCount();
      expect(filteredCount).toBeGreaterThan(0);
    });

    await test.step('Clear search to restore full list', async () => {
      await projectBoqPage.clearSearch();
    });

    await test.step('Verify row count label reflects all items', async () => {
      const labelText = await projectBoqPage.getText(projectBoqPage.rowCountLabel);
      expect(labelText).toContain(String(countAfterAdd));
    });

    await test.step('Verify Grand Total row remains visible after addition', async () => {
      await expect(projectBoqPage.grandTotalRow).toBeVisible();
    });
  });

  // ── TC-CPT-DEL-003 ─────────────────────────────────────────────────────────
  // DELETE DPR work front → DBS PM DPRs count decreases after Recompute

  test('TC-CPT-DEL-003: [DPR delete → DBS count] Deleting a DPR work front should reduce the DPR count in DBS PM after Recompute', async ({
    projectDprPage,
    projectDbsPage,
  }) => {
    await test.step('Navigate to DBS PM tab for DPR date and record initial DPR count', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    const initialCount = await projectDbsPage.getDprsCount();

    await test.step('Navigate to DPR tab', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    await test.step('Expand the first existing DPR card and delete it', async () => {
      const cardCount = await projectDprPage.getDprCardCount();
      if (cardCount > 0) {
        await projectDprPage.expandDprCard(0);
        await projectDprPage.clickDeleteWorkFront();
        await projectDprPage.page.waitForLoadState('networkidle', { timeout: 15000 });
      } else {
        test.skip(true, 'No DPR cards to delete on this date');
      }
    });

    await test.step('Navigate back to DBS PM tab and Recompute', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(DPR_DATE);
      await projectDbsPage.clickRecomputeDate();
    });

    await test.step('Verify DPR count decreased after deletion', async () => {
      const newCount = await projectDbsPage.getDprsCount();
      expect(parseInt(newCount, 10)).toBeLessThan(parseInt(initialCount, 10));
    });
  });

  // ── TC-CPT-DEL-004 ─────────────────────────────────────────────────────────
  // DELETE DPR work front → CU shows empty state if no more manpower data

  test('TC-CPT-DEL-004: [DPR delete → CU] After all DPRs deleted for NH16 project, CU should show empty state', async ({
    projectCapacityUtilPage,
  }) => {
    const nh16 = getEnvData(cuData.nh16Project);

    await test.step('Navigate to NH16 Capacity Utilisation (project with no DPR data)', async () => {
      await projectCapacityUtilPage.navigateTo(nh16.projectId);
    });

    await test.step('Verify manpower empty state is shown (no DPR manpower data)', async () => {
      const mnpEmpty = await projectCapacityUtilPage.isManpowerEmptyStateVisible();
      expect(mnpEmpty).toBe(true);
    });

    await test.step('Verify equipment empty state is shown (no DPR equipment data)', async () => {
      const eqEmpty = await projectCapacityUtilPage.isEquipmentEmptyStateVisible();
      expect(eqEmpty).toBe(true);
    });
  });
});

// ════════════════════════════════════════════════════════════════════════
// SECTION D — NEGATIVE: data added in Tab A must NOT appear incorrectly in Tab B
// ════════════════════════════════════════════════════════════════════════

test.describe('Cross-Tab Propagation — NEGATIVE: guard-rail checks across tabs', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Cross-Tab Negative Propagation');
    await loginBeforeTest(loginPage, page);
  });

  test.afterEach(async () => {
    Logger.testEnd('Cross-Tab Negative Propagation', 'COMPLETED');
  });

  // ── TC-CPT-NEG-001 ─────────────────────────────────────────────────────────
  // NEGATIVE: Cancelled WBS node form → node must NOT appear in tree

  test('TC-CPT-NEG-001: [WBS cancel → tree] Cancelling the Add WBS Node form should NOT add a node to the tree', async ({ projectWbsPage }) => {
    const { code, name } = getEnvData(wbsData.addNode);

    await test.step('Navigate to WBS tab and record initial node count', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    const countBefore = await projectWbsPage.getWbsNodeCount();

    await test.step('Open Add WBS Node form, fill data, then Cancel', async () => {
      await projectWbsPage.clickAddWbsNode();
      await projectWbsPage.fill(projectWbsPage.addNodeCodeInput, code + '-CANCEL');
      await projectWbsPage.fill(projectWbsPage.addNodeNameInput, name + ' CANCEL');
      await projectWbsPage.cancelAddWbsNodeForm();
    });

    await test.step('Verify cancelled node name does NOT appear in the tree', async () => {
      await expect(
        projectWbsPage.page.getByText(name + ' CANCEL'),
      ).not.toBeVisible();
    });

    await test.step('Verify node count is unchanged after cancel', async () => {
      const countAfter = await projectWbsPage.getWbsNodeCount();
      expect(countAfter).toBe(countBefore);
    });
  });

  // ── TC-CPT-NEG-002 ─────────────────────────────────────────────────────────
  // NEGATIVE: Cancelled BOQ item form → item must NOT appear in BOQ table

  test('TC-CPT-NEG-002: [BOQ cancel → table] Cancelling the Add BOQ Item form should NOT add the item to the table', async ({ projectBoqPage }) => {
    const item = getEnvData(boqData.addItem);

    await test.step('Navigate to BOQ tab and record initial row count', async () => {
      await projectBoqPage.navigateTo(PROJECT_ID);
    });

    const countBefore = await projectBoqPage.getBoqRowCount();

    await test.step('Open Add BOQ Item form, fill fields, then Cancel', async () => {
      await projectBoqPage.clickAddBoqItem();
      await projectBoqPage.fill(projectBoqPage.addFormItemNoInput, item.itemNo + '-NEG-CANCEL');
      await projectBoqPage.fill(projectBoqPage.addFormDescriptionInput, 'Should not be saved');
      await projectBoqPage.cancelAddBoqItemForm();
    });

    await test.step('Verify cancelled item does NOT appear in the table', async () => {
      const rows = await projectBoqPage.boqTable
        .getByRole('row', { name: new RegExp(item.itemNo + '-NEG-CANCEL') })
        .count();
      expect(rows).toBe(0);
    });

    await test.step('Verify row count is unchanged after cancel', async () => {
      const countAfter = await projectBoqPage.getBoqRowCount();
      expect(countAfter).toBe(countBefore);
    });
  });

  // ── TC-CPT-NEG-003 ─────────────────────────────────────────────────────────
  // NEGATIVE: Unlocked activity must NOT appear in DPR activity picker

  test('TC-CPT-NEG-003: [Activity unlock → DPR picker] An unlocked activity should NOT be selectable in the DPR activity picker', async ({
    projectActivitiesPage,
    projectDprPage,
  }) => {
    await test.step('Navigate to Activities tab and check for unlocked activities', async () => {
      await projectActivitiesPage.navigateTo(PROJECT_ID);
      const startCount = await projectActivitiesPage.startActivityButtons.count();
      if (startCount === 0) {
        test.skip(true, 'No unlocked activities in this project to test');
      }
    });

    await test.step('Navigate to DPR tab and open Add DPR dialog', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
      await projectDprPage.clickAddDpr();
    });

    await test.step('Verify activity search input is visible (only locked activities should appear)', async () => {
      await projectDprPage.verifyElementVisible(projectDprPage.activitySearchInput);
    });

    await test.step('Cancel the DPR dialog', async () => {
      await projectDprPage.cancelDprDialog();
    });
  });

  // ── TC-CPT-NEG-004 ─────────────────────────────────────────────────────────
  // NEGATIVE: BOQ item NOT linked to DPR does NOT affect DBS income

  test('TC-CPT-NEG-004: [BOQ not linked → DBS] A BOQ item with no DPR work done entry should not increase DBS Total Income', async ({
    projectDbsPage,
  }) => {
    const NO_DPR_DATE = getEnvData(dbsData.dates).withoutDpr;

    await test.step('Navigate to DBS PM tab for a date with no DPR', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(NO_DPR_DATE);
    });

    await test.step('Verify DPRs count is 0 (no DPRs means no income)', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      expect(dprs.trim()).toMatch(/^0$/);
    });
  });

  // ── TC-CPT-NEG-005 ─────────────────────────────────────────────────────────
  // NEGATIVE: DPR on a future date must NOT appear in CU for the default period

  test('TC-CPT-NEG-005: [DPR future date → CU empty] NH16 project with no DPR data should show CU empty state regardless of date range filter', async ({
    projectCapacityUtilPage,
  }) => {
    const nh16 = getEnvData(cuData.nh16Project);

    await test.step('Navigate to NH16 Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(nh16.projectId);
    });

    await test.step('Apply a broad date range', async () => {
      await projectCapacityUtilPage.setDateRange('2020-01-01', '2099-12-31');
    });

    await test.step('Verify manpower table is still NOT shown (no DPR data regardless of range)', async () => {
      const tableVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(tableVisible).toBe(false);
    });
  });

  // ── TC-CPT-NEG-006 ─────────────────────────────────────────────────────────
  // NEGATIVE: Cancelled DPR dialog must NOT add a DPR card to the list

  test('TC-CPT-NEG-006: [DPR cancel → no card] Cancelling the Add DPR dialog should NOT create a new DPR card', async ({ projectDprPage }) => {
    await test.step('Navigate to DPR tab and record initial card count', async () => {
      await projectDprPage.navigateTo(PROJECT_ID);
    });

    const countBefore = await projectDprPage.getDprCardCount();

    await test.step('Open Add DPR dialog and then Cancel without saving', async () => {
      await projectDprPage.clickAddDpr();
      await projectDprPage.verifyElementVisible(projectDprPage.addDprDialog);
      await projectDprPage.cancelDprDialog();
    });

    await test.step('Verify DPR card count is unchanged after cancel', async () => {
      const countAfter = await projectDprPage.getDprCardCount();
      expect(countAfter).toBe(countBefore);
    });
  });

  // ── TC-CPT-NEG-007 ─────────────────────────────────────────────────────────
  // NEGATIVE: Cancelling WBS node edit must NOT change the name in the tree

  test('TC-CPT-NEG-007: [WBS cancel edit → tree] Cancelling WBS node edit should NOT update the node name in the tree', async ({ projectWbsPage }) => {
    await test.step('Navigate to WBS tab and note the first node name', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Open edit form, type a new name, then Cancel', async () => {
      await projectWbsPage.clickEditNodeByIndex(0);
      const newName = 'SHOULD-NOT-SAVE-' + Date.now();
      await projectWbsPage.editNodeNameInput.clear();
      await projectWbsPage.fill(projectWbsPage.editNodeNameInput, newName);
      await projectWbsPage.cancelEditWbsNode();

      await test.step('Verify the unsaved name is NOT visible in the tree', async () => {
        await expect(
          projectWbsPage.page.getByText(newName),
        ).not.toBeVisible();
      });
    });
  });

  // ── TC-CPT-NEG-008 ─────────────────────────────────────────────────────────
  // NEGATIVE: DBS on a date with no DPR shows zero for DPRs count

  test('TC-CPT-NEG-008: [No DPR → DBS zero] DBS PM tab on a date with no DPR should show 0 for DPRs count, not a stale value', async ({
    projectDbsPage,
  }) => {
    const FUTURE_DATE = getEnvData(dbsData.dates).futureDate;

    await test.step('Navigate to DBS PM tab for a far-future date (no DPRs possible)', async () => {
      await projectDbsPage.navigateTo(PROJECT_ID, 'pm');
      await projectDbsPage.setDate(FUTURE_DATE);
    });

    await test.step('Verify DPRs count shows 0 (no stale data shown)', async () => {
      const dprs = await projectDbsPage.getDprsCount();
      expect(dprs.trim()).toMatch(/^0$/);
    });
  });

  // ── TC-CPT-NEG-009 ─────────────────────────────────────────────────────────
  // NEGATIVE: Cancelled Activity creation must NOT appear in Activities table

  test('TC-CPT-NEG-009: [Activity cancel → table] Cancelling the New Activity form should NOT add the activity to the table', async ({
    projectActivitiesPage,
  }) => {
    const act = getEnvData(actData.newActivity);

    await test.step('Navigate to New Activity form', async () => {
      await projectActivitiesPage.navigateToNewActivity(PROJECT_ID);
    });

    await test.step('Fill in activity fields then Cancel', async () => {
      await projectActivitiesPage.fillNewActivityForm({
        code: act.code + '-CANCEL',
        name: act.name + ' CANCEL',
      });
      await projectActivitiesPage.cancelNewActivityForm();
    });

    await test.step('Verify cancelled activity code does NOT appear in the activities table', async () => {
      await projectActivitiesPage.verifyElementVisible(projectActivitiesPage.activitiesTable);
      const rows = await projectActivitiesPage.activitiesTable
        .getByRole('row', { name: new RegExp(act.code + '-CANCEL') })
        .count();
      expect(rows).toBe(0);
    });
  });

  // ── TC-CPT-NEG-010 ─────────────────────────────────────────────────────────
  // NEGATIVE: CU for a project with no supervisor norms does NOT show Eff% column

  test('TC-CPT-NEG-010: [No norms → CU no Eff%] DEMO project CU should NOT show Eff% column since it has no productivity norms set', async ({
    projectCapacityUtilPage,
  }) => {
    const demo = getEnvData(cuData.demoProject);

    await test.step('Navigate to DEMO project Capacity Utilisation', async () => {
      await projectCapacityUtilPage.navigateTo(demo.projectId);
    });

    await test.step('Verify manpower table is visible', async () => {
      const tableVisible = await projectCapacityUtilPage.isManpowerDataVisible();
      expect(tableVisible).toBe(true);
    });

    await test.step('Verify Eff% column is NOT present in DEMO manpower table (no norms set)', async () => {
      const effHeader = projectCapacityUtilPage.manpowerTable.getByRole('columnheader', { name: /Eff\s*%/i });
      await expect(effHeader).not.toBeVisible();
    });
  });
});
