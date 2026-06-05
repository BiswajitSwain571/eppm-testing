import { test, expect } from '../../Fixtures/Plan/obs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import obsData from '../../Test-data/Plan/obs.data.json';

test.describe('Plan — OBS', () => {
  test.beforeEach(async () => {
    Logger.testStart('OBS Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('OBS Test', 'COMPLETED');
  });

  test('TC001: Should display OBS page with all elements and verify form open/cancel behaviour', async ({ obsPage, page }) => {
    await test.step('Navigate to OBS page', async () => {
      await obsPage.navigateToOBS();
      await expect(page).toHaveURL(/.*\/obs/);
    });

    await test.step('Verify page heading and tip', async () => {
      await obsPage.verifyPageHeading();
      await obsPage.verifySectionHeading();
      await obsPage.verifyTipParagraph();
    });

    await test.step('Verify toolbar buttons and search input', async () => {
      await obsPage.verifyToolbarButtonsVisible();
      await obsPage.verifySearchInputVisible();
    });

    await test.step('Verify node form opens when Add Root Node is clicked', async () => {
      await obsPage.clickAddRootNode();
      await obsPage.verifyNodeFormOpen();
    });

    await test.step('Verify node form closes when Cancel is clicked', async () => {
      await obsPage.cancelNodeForm();
      await obsPage.verifyNodeFormClosed();
    });
  });

  test('TC002: Should create parent and child OBS nodes', async ({ obsPage }) => {
    const { constructionNodes } = getEnvData(obsData);
    const { root, engineering, projectManagement } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);
    const rootCode = `${root.code}-${suffix}`;

    await test.step('Navigate to OBS page', async () => {
      await obsPage.navigateToOBS();
    });

    await test.step('Create parent (root) node', async () => {
      await obsPage.clickAddRootNode();
      await obsPage.fillNodeForm({ code: rootCode, name: root.name, description: root.description });
      await obsPage.saveNodeForm();
      await obsPage.verifyNodeInTree(root.name);
    });

    await test.step('Create Engineering Department child node', async () => {
      await obsPage.clickAddChildNode(rootCode);
      await obsPage.fillNodeForm({
        code: `${engineering.code}-${suffix}`,
        name: engineering.name,
        description: engineering.description,
      });
      await obsPage.saveNodeForm();
      await obsPage.verifyNodeInTree(engineering.name);
    });

    await test.step('Create Project Management child node', async () => {
      await obsPage.clickAddChildNode(rootCode);
      await obsPage.fillNodeForm({
        code: `${projectManagement.code}-${suffix}`,
        name: projectManagement.name,
        description: projectManagement.description,
      });
      await obsPage.saveNodeForm();
      await obsPage.verifyNodeInTree(projectManagement.name);
    });
  });

  test('TC003: Should delete child and parent OBS nodes (cleanup)', async ({ obsPage }) => {
    const { constructionNodes } = getEnvData(obsData);
    const { nodeToDelete, engineering } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);
    const parentCode = `${nodeToDelete.code}-${suffix}`;
    const childCode = `${engineering.code}-${suffix}`;

    await test.step('Navigate to OBS page', async () => {
      await obsPage.navigateToOBS();
    });

    await test.step('Create parent node for cleanup', async () => {
      await obsPage.clickAddRootNode();
      await obsPage.fillNodeForm({ code: parentCode, name: nodeToDelete.name, description: nodeToDelete.description });
      await obsPage.saveNodeForm();
      await obsPage.verifyNodeInTree(nodeToDelete.name);
    });

    await test.step('Create child node under parent for cleanup', async () => {
      await obsPage.clickAddChildNode(parentCode);
      await obsPage.fillNodeForm({ code: childCode, name: engineering.name, description: engineering.description });
      await obsPage.saveNodeForm();
      await obsPage.verifyNodeInTree(engineering.name);
    });

    await test.step('Delete child node and verify removal', async () => {
      await obsPage.deleteNode(childCode);
      await obsPage.verifyNodeNotInTree(childCode);
    });

    await test.step('Delete parent node and verify removal', async () => {
      await obsPage.deleteNode(parentCode);
      await obsPage.verifyNodeNotInTree(parentCode);
    });
  });
});
