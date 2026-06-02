import { test, expect } from '../../Fixtures/Plan/project-wbs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import wbsData from '../../Test-data/Plan/wbs.data.json';

const { projectId: PROJECT_ID, projectName, projectCode } = getEnvData(wbsData.page);
const listViewHeaders = getEnvData(wbsData.listViewHeaders);
const templates       = getEnvData(wbsData.templates);

test.describe('Plan — Project WBS Tab', () => {
  test('WBS: navigation, elements, tree view, list view, Apply Template modal, Generate with AI dialog', async ({ projectWbsPage, page }) => {
    Logger.testStart('Project WBS Tab Test');

    // ── TC001: Navigate to WBS tab and verify URL ────────────────────────────
    await test.step('TC001: Navigate to WBS tab and verify URL contains ?tab=wbs', async () => {
      await projectWbsPage.navigateTo(PROJECT_ID);
      await expect(page).toHaveURL(/.*tab=wbs/);
    });

    // ── TC002: WBS tab button is active ──────────────────────────────────────
    await test.step('TC002: Verify WBS tab button is active', async () => {
      await projectWbsPage.verifyWbsTabActive();
    });

    // ── TC003: Page header ────────────────────────────────────────────────────
    await test.step('TC003: Verify project name and project code are visible in the header', async () => {
      await projectWbsPage.verifyPageHeader(projectName, projectCode);
    });

    // ── TC004: Breadcrumb ─────────────────────────────────────────────────────
    await test.step('TC004: Verify breadcrumb shows Projects link', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.breadcrumbProjects);
    });

    // ── TC005: Tip banner ─────────────────────────────────────────────────────
    await test.step('TC005: Verify tip banner "Tip · Work Breakdown Structure (WBS)" is visible', async () => {
      await projectWbsPage.verifyTipBanner();
    });

    // ── TC006: Tree/List toggle buttons ──────────────────────────────────────
    await test.step('TC006: Verify Tree and List view toggle buttons are visible', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.treeViewButton);
      await projectWbsPage.verifyElementVisible(projectWbsPage.listViewButton);
    });

    // ── TC007: Shared toolbar ─────────────────────────────────────────────────
    await test.step('TC007: Verify Apply Template, Generate with AI and Add WBS Node buttons are visible', async () => {
      await projectWbsPage.verifySharedToolbar();
    });

    // ── TC008: WBS heading in tree view ──────────────────────────────────────
    await test.step('TC008: Verify "Work Breakdown Structure" heading is visible in tree view', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.wbsHeading);
    });

    // ── TC009: Add WBS Node form — open, verify fields, cancel ───────────────
    await test.step('TC009: Open Add WBS Node form, verify Code / Name inputs and Create button, then cancel', async () => {
      await projectWbsPage.clickAddWbsNode();
      await projectWbsPage.verifyAddNodeFormVisible();
      await projectWbsPage.cancelAddNodeForm();
    });

    // ── TC010: Add child node form — open, verify label, cancel ──────────────
    await test.step('TC010: Open Add child node form on first tree node, verify parent label, then cancel', async () => {
      await projectWbsPage.clickAddChildNodeByIndex(0);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addChildFormLabel);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeCodeInput);
      await projectWbsPage.verifyElementVisible(projectWbsPage.addNodeNameInput);
      await projectWbsPage.cancelAddChildForm();
    });

    // ── TC011: Edit node form — open, verify fields, cancel ──────────────────
    await test.step('TC011: Open Edit node form on first tree node, verify Name input and Cost Account select, then cancel', async () => {
      await projectWbsPage.clickEditNodeByIndex(0);
      await projectWbsPage.verifyEditNodeFormVisible();
      await projectWbsPage.cancelEditNode();
    });

    // ── TC012: Switch to List view ────────────────────────────────────────────
    await test.step('TC012: Switch to List view and verify table is visible', async () => {
      await projectWbsPage.switchToListView();
      await projectWbsPage.verifyListViewElements();
    });

    // ── TC013: List view table headers ────────────────────────────────────────
    await test.step('TC013: Verify all expected List view column headers are present', async () => {
      await projectWbsPage.verifyListTableHeaders(listViewHeaders);
    });

    // ── TC014: List view stats bar ────────────────────────────────────────────
    await test.step('TC014: Verify all status counters (TOTAL, DONE, IN PROGRESS, PLANNED, AT RISK, DELAYED) are visible', async () => {
      await projectWbsPage.verifyAllListStats();
    });

    // ── TC015: List view sub-toolbar buttons ──────────────────────────────────
    await test.step('TC015: Verify New Package, Filter, Sort, Group by and Export buttons are visible', async () => {
      await projectWbsPage.verifyElementVisible(projectWbsPage.newPackageButton);
      await projectWbsPage.verifyElementVisible(projectWbsPage.filterButton);
      await projectWbsPage.verifyElementVisible(projectWbsPage.sortButton);
      await projectWbsPage.verifyElementVisible(projectWbsPage.exportButton);
    });

    // ── TC016: Switch back to Tree view ──────────────────────────────────────
    await test.step('TC016: Switch back to Tree view and verify WBS heading is visible', async () => {
      await projectWbsPage.switchToTreeView();
      await projectWbsPage.verifyElementVisible(projectWbsPage.wbsHeading);
    });

    // ── TC017: Apply Template modal ───────────────────────────────────────────
    await test.step('TC017: Open Apply Template modal, verify all three templates and info text, then cancel', async () => {
      await projectWbsPage.clickApplyTemplate();
      await projectWbsPage.verifyApplyTemplateModalVisible();
      for (const tmpl of templates) {
        await projectWbsPage.verifyElementVisible(
          page.getByRole('button', { name: new RegExp(tmpl) }),
        );
      }
      await projectWbsPage.cancelApplyTemplate();
    });

    // ── TC018: Generate with AI dialog — open and verify ─────────────────────
    await test.step('TC018: Open Generate with AI dialog, verify heading, From scratch and From document tabs', async () => {
      await projectWbsPage.openGenerateWbsAiDialog();
      await projectWbsPage.verifyGenerateWbsAiDialogOpen();
    });

    // ── TC019: From scratch tab elements ─────────────────────────────────────
    await test.step('TC019: Switch to From scratch tab and verify Project Type, Description, Additional Context, Target Depth fields and Generate button', async () => {
      await projectWbsPage.switchToFromScratchTab();
      await projectWbsPage.verifyFromScratchModeElements();
    });

    // ── TC020: From document tab elements ────────────────────────────────────
    await test.step('TC020: Switch to From document tab and verify Generate from document button is visible', async () => {
      await projectWbsPage.switchToFromDocumentTab();
      await projectWbsPage.verifyFromDocumentModeElements();
    });

    // ── TC021: Close AI dialog ────────────────────────────────────────────────
    await test.step('TC021: Close the Generate with AI dialog via Cancel and verify it is dismissed', async () => {
      await projectWbsPage.cancelGenerateWbsAiDialog();
      await expect(projectWbsPage.generateWbsAiDialog).not.toBeVisible();
    });

    Logger.testEnd('Project WBS Tab Test', 'COMPLETED');
  });
});