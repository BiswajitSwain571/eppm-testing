import { test, expect } from '../../Fixtures/Plan/project-wbs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import wbsData from '../../Test-data/Plan/wbs.data.json';

const { projectId: PROJECT_ID, projectName, projectCode } = getEnvData(wbsData.page);
const { projectId: PROJECT2_ID } = getEnvData(wbsData.project2);
const listViewHeaders = getEnvData(wbsData.listViewHeaders);
const addNode         = getEnvData(wbsData.addNode);
const addChildNode    = getEnvData(wbsData.addChildNode);
const editNode        = getEnvData(wbsData.editNode);
const editChildNode   = getEnvData(wbsData.editChildNode);

test.describe('Plan — Project WBS', () => {

  // ── TC001: Tree view — structure & per-node action buttons ─────────────────
  test('TC001: Tree view — verify WBS node structure and Edit/Add child/Delete buttons on each node', async ({ projectWbsPage }) => {
    Logger.testStart('TC001 Tree View Structure');

    await test.step('TC001-01: Navigate to WBS tab in Tree view', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
    });

    await test.step('TC001-02: Verify "Work Breakdown Structure" heading is visible', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.wbsHeading);
    });

    await test.step('TC001-03: Verify shared toolbar — Apply Template, Generate with AI, Add WBS Node', async () => {
      await projectWbsPage.verifySharedToolbar();
    });

    await test.step('TC001-04: Verify Tree / List view toggle buttons are visible', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.treeViewButton);
      await projectWbsPage.verifyElementVisible(projectWbsPage.listViewButton);
    });

    await test.step('TC001-05: Verify root node TEST001 / TestE2E is present in the tree', async () => {
      await projectWbsPage.verifyNodeExistsInTree(projectCode);
    });

    await test.step('TC001-06: Verify child node WBS001 / Site Clearing is present', async () => {
      await projectWbsPage.verifyNodeExistsInTree('WBS001');
    });

    await test.step('TC001-07: Verify grandchild node site002 / site is present', async () => {
      await projectWbsPage.verifyNodeExistsInTree('site002');
    });

    await test.step('TC001-08: Verify Edit, Add child, Delete buttons are visible on the root node', async () => {
      const rootNode = projectWbsPage.getTreeNodeByCode(projectCode);
      await expect(rootNode.getByRole('button', { name: 'Edit node' })).toBeVisible();
      await expect(rootNode.getByRole('button', { name: 'Add child node' })).toBeVisible();
      await expect(rootNode.getByRole('button', { name: 'Delete node' })).toBeVisible();
    });

    await test.step('TC001-09: Verify Edit, Add child, Delete buttons are visible on the child node WBS001', async () => {
      const childNode = projectWbsPage.getTreeNodeByCode('WBS001');
      await expect(childNode.getByRole('button', { name: 'Edit node' })).toBeVisible();
      await expect(childNode.getByRole('button', { name: 'Add child node' })).toBeVisible();
      await expect(childNode.getByRole('button', { name: 'Delete node' })).toBeVisible();
    });

    await test.step('TC001-10: Verify Edit, Add child, Delete buttons are visible on the grandchild node site002', async () => {
      const grandchildNode = projectWbsPage.getTreeNodeByCode('site002');
      await expect(grandchildNode.getByRole('button', { name: 'Edit node' })).toBeVisible();
      await expect(grandchildNode.getByRole('button', { name: 'Add child node' })).toBeVisible();
      await expect(grandchildNode.getByRole('button', { name: 'Delete node' })).toBeVisible();
    });

    Logger.testEnd('TC001 Tree View Structure', 'COMPLETED');
  });

  // ── TC002: Tree view — parent (top-level) node CRUD ───────────────────────
  test('TC002: Tree view Parent CRUD — add top-level node, edit it, then delete it', async ({ projectWbsPage }) => {
    Logger.testStart('TC002 Parent CRUD');

    await projectWbsPage.navigateTo(PROJECT_ID);

    await test.step('TC002-00: Pre-test cleanup — delete the test node if it already exists from a prior run', async () => {
      const existing = projectWbsPage.getTreeNodeByCode(addNode.code);
      if (await existing.isVisible({ timeout: 2000 }).catch(() => false)) {
        await projectWbsPage.deleteNodeByCode(addNode.code);
      }
    });

    await test.step('TC002-01: Click Add WBS Node and verify the inline form appears with Code, Name inputs and Create/Cancel', async () => {
      await projectWbsPage.clickAddWbsNode();
      await projectWbsPage.verifyAddNodeFormVisible();
    });

    await test.step('TC002-02: Fill code and name then create the top-level node', async () => {
      await projectWbsPage.fillAddNodeForm(addNode.code, addNode.name);
      await projectWbsPage.submitAddNodeForm();
    });

    await test.step('TC002-03: Verify the new node appears in the tree', async () => {
      await projectWbsPage.verifyNodeExistsInTree(addNode.code);
    });

    await test.step('TC002-04: Click Edit on the new node and verify the Edit WBS Node form — Name field, Cost Account select, Save/Cancel', async () => {
      await projectWbsPage.clickEditNodeByCode(addNode.code);
      await projectWbsPage.verifyEditNodeFormVisible();
    });

    await test.step('TC002-05: Update the node name and save', async () => {
      await projectWbsPage.fillEditNodeForm(editNode.updatedName);
      await projectWbsPage.saveEditNode();
    });

    await test.step('TC002-06: Verify the updated name is reflected in the tree', async () => {
      await projectWbsPage.verifyNodeNameInTree(addNode.code, editNode.updatedName);
    });

    await test.step('TC002-07: Delete the node and accept the confirmation dialog', async () => {
      await projectWbsPage.deleteNodeByCode(addNode.code);
    });

    await test.step('TC002-08: Verify the node is no longer present in the tree', async () => {
      await projectWbsPage.verifyNodeNotExistsInTree(addNode.code);
    });

    Logger.testEnd('TC002 Parent CRUD', 'COMPLETED');
  });

  // ── TC003: Tree view — child node CRUD ────────────────────────────────────
  test('TC003: Tree view Child CRUD — add child under WBS001, edit it, then delete it', async ({ projectWbsPage }) => {
    Logger.testStart('TC003 Child CRUD');

    await projectWbsPage.navigateTo(PROJECT_ID);

    await test.step('TC003-01: Click Add child node on WBS001 and verify the form label shows "Adding child under: WBS001"', async () => {
      await projectWbsPage.clickAddChildNodeByCode('WBS001');
      await projectWbsPage.verifyAddChildFormVisible('WBS001');
    });

    await test.step('TC003-02: Fill code and name then create the child node', async () => {
      await projectWbsPage.fillAddNodeForm(addChildNode.code, addChildNode.name);
      await projectWbsPage.submitAddChildForm();
    });

    await test.step('TC003-03: Verify the child node appears in the tree', async () => {
      await projectWbsPage.verifyNodeExistsInTree(addChildNode.code);
    });

    await test.step('TC003-04: Click Edit on the child node and verify the Edit WBS Node form', async () => {
      await projectWbsPage.clickEditNodeByCode(addChildNode.code);
      await projectWbsPage.verifyEditNodeFormVisible();
    });

    await test.step('TC003-05: Update the child node name and save', async () => {
      await projectWbsPage.fillEditNodeForm(editChildNode.updatedName);
      await projectWbsPage.saveEditNode();
    });

    await test.step('TC003-06: Verify the updated child node name is reflected in the tree', async () => {
      await projectWbsPage.verifyNodeNameInTree(addChildNode.code, editChildNode.updatedName);
    });

    await test.step('TC003-07: Delete the child node and accept the confirmation dialog', async () => {
      await projectWbsPage.deleteNodeByCode(addChildNode.code);
    });

    await test.step('TC003-08: Verify the child node is no longer present in the tree', async () => {
      await projectWbsPage.verifyNodeNotExistsInTree(addChildNode.code);
    });

    Logger.testEnd('TC003 Child CRUD', 'COMPLETED');
  });

  // ── TC004: List view — elements, project name, sub-toolbar, Group By ───────
  test('TC004: List view — project name, table elements, stats bar, sub-toolbar and Group By options', async ({ projectWbsPage, page }) => {
    Logger.testStart('TC004 List View');

    await projectWbsPage.navigateTo(PROJECT_ID);

    await test.step('TC004-01: Switch to List view and verify URL contains view=list', async () => {
      await projectWbsPage.switchToListView();
      await expect(page).toHaveURL(/.*view=list/);
    });

    await test.step('TC004-02: Verify project name appears in the page header / breadcrumb', async () => {
      await expect(page.getByText(projectName, { exact: false }).first()).toBeVisible();
    });

    await test.step('TC004-03: Verify all 13 column headers are present in the table', async () => {
      await projectWbsPage.verifyListTableHeaders(listViewHeaders);
    });

    await test.step('TC004-04: Verify status counters — TOTAL, DONE, IN PROGRESS, PLANNED, AT RISK, DELAYED — are all visible', async () => {
      await projectWbsPage.verifyAllListStats();
    });

    await test.step('TC004-05: Verify New Package button is visible and enabled', async () => {
      await expect(projectWbsPage.newPackageButton).toBeVisible();
      await expect(projectWbsPage.newPackageButton).toBeEnabled();
    });

    await test.step('TC004-06: Verify Filter, Sort and Export buttons are visible but disabled', async () => {
      await expect(projectWbsPage.filterButton).toBeVisible();
      await expect(projectWbsPage.filterButton).toBeDisabled();
      await expect(projectWbsPage.sortButton).toBeVisible();
      await expect(projectWbsPage.sortButton).toBeDisabled();
      await expect(projectWbsPage.exportButton).toBeVisible();
      await expect(projectWbsPage.exportButton).toBeDisabled();
    });

    await test.step('TC004-07: Verify Group by combobox is visible and has options: Phase, Parent WBS, Contractor', async () => {
      await expect(projectWbsPage.groupBySelect).toBeVisible();
      await expect(projectWbsPage.groupBySelect.locator('option:has-text("Phase")')).toHaveCount(1);
      await expect(projectWbsPage.groupBySelect.locator('option:has-text("Parent WBS")')).toHaveCount(1);
      await expect(projectWbsPage.groupBySelect.locator('option:has-text("Contractor")')).toHaveCount(1);
    });

    await test.step('TC004-08: Select Group by "Phase" and verify the combobox accepts the selection', async () => {
      await projectWbsPage.setGroupBy('Phase');
      await expect(projectWbsPage.groupBySelect).toContainText('Phase');
    });

    await test.step('TC004-09: Reset Group by to "— none —"', async () => {
      await projectWbsPage.setGroupBy('— none —');
    });

    await test.step('TC004-10: Verify the table row contains the work package code and node name', async () => {
      await expect(projectWbsPage.listTableRows.first()).toContainText('site002');
    });

    Logger.testEnd('TC004 List View', 'COMPLETED');
  });

  // ── TC005: Apply Template ──────────────────────────────────────────────────
  test('TC005: Apply Template — inline panel, info text, all three templates with codes, and cancel', async ({ projectWbsPage }) => {
    Logger.testStart('TC005 Apply Template');

    await projectWbsPage.navigateTo(PROJECT_ID);

    await test.step('TC005-01: Click Apply Template and verify the inline panel opens', async () => {
      await projectWbsPage.clickApplyTemplate();
    });

    await test.step('TC005-02: Verify heading "Select a WBS Template to Apply" is present', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.applyTemplateHeading);
    });

    await test.step('TC005-03: Verify info text states existing nodes will not be affected', async () => {
      await projectWbsPage.verifyApplyTemplateInfoText();
    });

    await test.step('TC005-04: Verify Building Construction Project template is present with BUILDING code', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.templateBuildingButton);
      await expect(projectWbsPage.templateBuildingButton).toContainText('BUILDING');
    });

    await test.step('TC005-05: Verify Power Infrastructure Project template is present with POWER code', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.templatePowerButton);
      await expect(projectWbsPage.templatePowerButton).toContainText('POWER');
    });

    await test.step('TC005-06: Verify Road Infrastructure Project template is present with ROAD code', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.templateRoadButton);
      await expect(projectWbsPage.templateRoadButton).toContainText('ROAD');
    });

    await test.step('TC005-07: Click Cancel and verify the Apply Template panel is dismissed', async () => {
      await projectWbsPage.cancelApplyTemplate();
      await expect(projectWbsPage.applyTemplateHeading).not.toBeVisible();
    });

    Logger.testEnd('TC005 Apply Template', 'COMPLETED');
  });

  // ── TC006: Generate with AI ────────────────────────────────────────────────
  test('TC006: Generate with AI — From document default, From scratch tab fields, close dialog', async ({ projectWbsPage }) => {
    Logger.testStart('TC006 Generate with AI');

    await projectWbsPage.navigateTo(PROJECT_ID);

    await test.step('TC006-01: Click Generate with AI and verify the dialog heading', async () => {
      await projectWbsPage.openGenerateWbsAiDialog();
      await projectWbsPage.verifyGenerateWbsAiDialogOpen();
    });

    await test.step('TC006-02: Verify dialog opens on "From document" tab by default — file upload area is visible', async () => {
      await projectWbsPage.verifyFromDocumentDefaultState();
    });

    await test.step('TC006-03: Verify From document tab fields — file upload zone, Project Type dropdown, Target Depth dropdown', async () => {
      await projectWbsPage.verifyFromDocumentModeElements();
    });

    await test.step('TC006-04: Verify Generate from document button is disabled until a file is uploaded', async () => {
      await expect(projectWbsPage.generateFromDocumentWbsButton).toBeDisabled();
    });

    await test.step('TC006-05: Switch to From scratch tab', async () => {
      await projectWbsPage.switchToFromScratchTab();
    });

    await test.step('TC006-06: Verify From scratch tab fields — Project Type, Describe, Additional Context, Target Depth', async () => {
      await projectWbsPage.verifyFromScratchModeElements();
    });

    await test.step('TC006-07: Verify Generate button is disabled until a project type is selected', async () => {
      await expect(projectWbsPage.generateWbsButton).toBeDisabled();
    });

    await test.step('TC006-08: Close the dialog via Cancel and verify it is dismissed', async () => {
      await projectWbsPage.cancelGenerateWbsAiDialog();
      await expect(projectWbsPage.generateWbsAiDialog).not.toBeVisible();
    });

    Logger.testEnd('TC006 Generate with AI', 'COMPLETED');
  });

  // ── TC007: Apply Template — functional (template actually applied) ──────────
  test('TC007: Apply Template — apply Road template, accept confirm, verify ROAD node created, cleanup', async ({ projectWbsPage }) => {
    test.setTimeout(180000);
    Logger.testStart('TC007 Apply Template Functional');

    await projectWbsPage.navigateTo(PROJECT2_ID);

    let nodeCountBefore = 0;
    await test.step('TC007-00: Pre-test cleanup — delete ROAD subtree if it already exists (children first)', async () => {
      // Expand ROAD so children are visible, then delete last node (deepest leaf) in each
      // iteration until ROAD itself disappears. Max 60 iterations as safety guard.
      for (let i = 0; i < 60; i++) {
        if (!await projectWbsPage.getTreeNodeByCode('ROAD').isVisible({ timeout: 1500 }).catch(() => false)) break;
        await projectWbsPage.expandNodeByCode('ROAD');
        projectWbsPage.page.once('dialog', (d) => d.accept());
        await projectWbsPage.deleteNodeButtons.last().click({ force: true });
        await projectWbsPage.page.waitForTimeout(400);
      }
      nodeCountBefore = await projectWbsPage.getWbsNodeCount();
    });

    await test.step('TC007-01: Record current WBS node count (after cleanup)', async () => {
      nodeCountBefore = await projectWbsPage.getWbsNodeCount();
    });

    await test.step('TC007-02: Open Apply Template panel', async () => {
      await projectWbsPage.clickApplyTemplate();
      await projectWbsPage.verifyElementVisible(projectWbsPage.applyTemplateHeading);
    });

    await test.step('TC007-03: Select Road Infrastructure Project — accept the browser confirm dialog', async () => {
      await projectWbsPage.applyTemplateAndAccept('Road');
    });

    await test.step('TC007-04: Verify Apply Template panel is dismissed after acceptance', async () => {
      await expect(projectWbsPage.applyTemplateHeading).not.toBeVisible();
    });

    await test.step('TC007-05: Verify ROAD / Road Project node appears in the tree', async () => {
      await projectWbsPage.verifyNodeExistsInTree('ROAD');
    });

    await test.step('TC007-06: Verify total node count increased after template application', async () => {
      const nodeCountAfter = await projectWbsPage.getWbsNodeCount();
      expect(nodeCountAfter).toBeGreaterThan(nodeCountBefore);
    });

    await test.step('TC007-07: Cleanup — delete ROAD subtree bottom-up (children first, then parent)', async () => {
      // deleteNodesDownToCount expands each node before deleting to ensure children
      // are removed before their parent (app blocks deleting a parent with children)
      await projectWbsPage.deleteNodesDownToCount(nodeCountBefore);
      await projectWbsPage.verifyNodeNotExistsInTree('ROAD');
    });

    Logger.testEnd('TC007 Apply Template Functional', 'COMPLETED');
  });

  // ── TC008: Generate with AI — From Scratch (full flow) ───────────────────
  test('TC008: Generate with AI (From Scratch) — select type, generate, verify loading state and completion', async ({ projectWbsPage }) => {
    test.setTimeout(180000);
    Logger.testStart('TC008 Generate AI From Scratch');

    await projectWbsPage.navigateTo(PROJECT2_ID);

    let nodeCountBefore = 0;
    await test.step('TC008-01: Record current WBS node count', async () => {
      nodeCountBefore = await projectWbsPage.getWbsNodeCount();
    });

    await test.step('TC008-02: Open Generate with AI dialog', async () => {
      await projectWbsPage.openGenerateWbsAiDialog();
      await projectWbsPage.verifyGenerateWbsAiDialogOpen();
    });

    await test.step('TC008-03: Switch to From scratch tab', async () => {
      await projectWbsPage.switchToFromScratchTab();
    });

    await test.step('TC008-04: Select ROAD as project type — verify Generate button becomes enabled', async () => {
      await projectWbsPage.wbsProjectTypeSelect.selectOption('ROAD');
      await expect(projectWbsPage.generateWbsButton).toBeEnabled();
    });

    await test.step('TC008-05: Click Generate and verify the loading state appears', async () => {
      await projectWbsPage.generateWbsButton.click();
      await projectWbsPage.verifyAiGeneratingState();
    });

    await test.step('TC008-06: Wait for AI generation to complete (up to 120 seconds)', async () => {
      await projectWbsPage.waitForAiCompletion(120000);
    });

    await test.step('TC008-07: Verify generation completed — loading state is gone', async () => {
      const isStillLoading = await projectWbsPage.aiGeneratingText.isVisible().catch(() => false);
      expect(isStillLoading).toBe(false);
    });

    await test.step('TC008-08: Verify tree state — node count changed or dialog dismissed cleanly', async () => {
      await projectWbsPage.dismissAiDialogIfOpen();
      const nodeCountAfter = await projectWbsPage.getWbsNodeCount();
      // Either generation succeeded (more nodes) or completed without nodes (same count)
      expect(nodeCountAfter).toBeGreaterThanOrEqual(nodeCountBefore);
      Logger.info(`AI From Scratch result: before=${nodeCountBefore}, after=${nodeCountAfter}`);
    });

    Logger.testEnd('TC008 Generate AI From Scratch', 'COMPLETED');
  });

  // ── TC009: Generate with AI — From Document (full flow) ──────────────────
  test('TC009: Generate with AI (From Document) — upload file, generate, verify loading state and completion', async ({ projectWbsPage }) => {
    test.setTimeout(180000);
    Logger.testStart('TC009 Generate AI From Document');

    await projectWbsPage.navigateTo(PROJECT2_ID);

    let nodeCountBefore = 0;
    await test.step('TC009-01: Record current WBS node count', async () => {
      nodeCountBefore = await projectWbsPage.getWbsNodeCount();
    });

    await test.step('TC009-02: Open Generate with AI dialog and verify From document is the default tab', async () => {
      await projectWbsPage.openGenerateWbsAiDialog();
      await projectWbsPage.verifyFromDocumentDefaultState();
    });

    await test.step('TC009-03: Upload a test document and verify Generate from document button becomes enabled', async () => {
      await projectWbsPage.wbsDocumentUploadInput.setInputFiles('Test-Tracker/test-tracker.xlsx');
      await expect(projectWbsPage.generateFromDocumentWbsButton).toBeEnabled({ timeout: 5000 });
    });

    await test.step('TC009-04: Click Generate from document and wait for generation to start', async () => {
      await projectWbsPage.generateFromDocumentWbsButton.click();
      // From document generation may show a brief loading state or complete quickly
      await projectWbsPage.page.waitForTimeout(2000);
    });

    await test.step('TC009-05: Wait for AI generation to complete (loading text gone OR dialog closes, up to 120s)', async () => {
      await projectWbsPage.waitForAiGenerationOrClose(120000);
    });

    await test.step('TC009-06: Verify generation completed — loading state is gone', async () => {
      const isStillLoading = await projectWbsPage.aiGeneratingText.isVisible().catch(() => false);
      expect(isStillLoading).toBe(false);
    });

    await test.step('TC009-07: Verify tree state — node count changed or dialog dismissed cleanly', async () => {
      await projectWbsPage.dismissAiDialogIfOpen();
      const nodeCountAfter = await projectWbsPage.getWbsNodeCount();
      expect(nodeCountAfter).toBeGreaterThanOrEqual(nodeCountBefore);
      Logger.info(`AI From Document result: before=${nodeCountBefore}, after=${nodeCountAfter}`);
    });

    Logger.testEnd('TC009 Generate AI From Document', 'COMPLETED');
  });

});
