import { test, expect } from '../../Fixtures/Plan/eps.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import epsData from '../../Test-data/Plan/eps.data.json';

test.describe('Plan — EPS', () => {

  test('EPS: Full flow — page load, add, child nodes, edit, delete', async ({ epsPage, page }) => {
    Logger.testStart('EPS Test');

    const { constructionNodes } = getEnvData(epsData);
    const { root, building, infrastructure } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);
    const rootCode     = `${root.code}-${suffix}`;
    const buildingCode = `${building.code}-${suffix}`;
    const infraCode    = `${infrastructure.code}-${suffix}`;

    // ── TC001: Navigate and verify page elements ───────────────────────────
    await test.step('TC001: Navigate to EPS page and verify all page elements', async () => {
      await epsPage.navigateToEPS();
      await expect(page).toHaveURL(/.*\/eps/);
      await epsPage.verifyPageHeading();
      await epsPage.verifyPageSubtitle();
      await epsPage.verifyTipBannerVisible();
      await epsPage.verifyToolbarVisible();
      await epsPage.verifySearchVisible();
      await epsPage.verifyAllPageElements();
    });

    // ── TC002: Open inline add form ────────────────────────────────────────
    await test.step('TC002: Open the inline node form when Add Root Node is clicked', async () => {
      await epsPage.clickAddRootNode();
      await epsPage.verifyInlineFormVisible();
    });

    // ── TC003: Cancel closes the form ──────────────────────────────────────
    await test.step('TC003: Cancel closes the inline form', async () => {
      await epsPage.cancelNodeForm();
      await epsPage.verifyInlineFormNotVisible();
    });

    // ── TC004: Create root node ────────────────────────────────────────────
    await test.step('TC004: Create Construction Projects root EPS node', async () => {
      await epsPage.clickAddRootNode();
      await epsPage.fillNodeForm({ code: rootCode, name: root.name });
      await epsPage.submitNodeForm();
      await epsPage.verifyNodeExists(rootCode);
    });

    // ── TC005: Add child — Building Construction ───────────────────────────
    await test.step('TC005: Add Building Construction as a child of the root node', async () => {
      await epsPage.clickAddChildNode(rootCode);
      await epsPage.fillNodeForm({ code: buildingCode, name: building.name });
      await epsPage.submitNodeForm();
      await epsPage.clickExpandAll();
      await epsPage.verifyNodeExists(buildingCode);
    });

    // ── TC006: Add child — Infrastructure Projects ─────────────────────────
    await test.step('TC006: Add Infrastructure Projects as a child of the root node', async () => {
      await epsPage.clickAddChildNode(rootCode);
      await epsPage.fillNodeForm({ code: infraCode, name: infrastructure.name });
      await epsPage.submitNodeForm();
      await epsPage.clickExpandAll();
      await epsPage.verifyNodeExists(infraCode);
    });

    // ── TC007: Edit Building Construction node name ────────────────────────
    await test.step('TC007: Edit the Building Construction child node name', async () => {
      await epsPage.editNodeName(buildingCode, building.updatedName);
      await epsPage.verifyNodeExists(buildingCode);
    });

    // ── TC008: Delete all created nodes — children before parent ──────────
    await test.step('TC008: Delete all created nodes — children before parent', async () => {
      // Expand all to ensure child nodes are visible
      await epsPage.clickExpandAll();

      // Delete children first (BLDG, INFRA) before deleting the parent
      await epsPage.deleteNode(buildingCode);
      await epsPage.verifyNodeNotExists(buildingCode);
      await epsPage.deleteNode(infraCode);
      await epsPage.verifyNodeNotExists(infraCode);

      // Delete the root node (no children left)
      await epsPage.deleteNode(rootCode);
      await epsPage.verifyNodeNotExists(rootCode);
    });

    Logger.testEnd('EPS Test', 'COMPLETED');
  });

});