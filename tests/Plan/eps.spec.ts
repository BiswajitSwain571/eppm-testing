import { test, expect } from '../../Fixtures/Plan/eps.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import epsData from '../../Test-data/Plan/eps.data.json';

test.describe('Plan — EPS', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('EPS Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('EPS Test', 'COMPLETED');
  });

  test('TC001: Should navigate to EPS page and verify all page elements are present', async ({ epsPage, page }) => {
    await epsPage.navigateToEPS();
    await expect(page).toHaveURL(/.*\/eps/);
    await epsPage.verifyPageHeading();
    await epsPage.verifyPageSubtitle();
    await epsPage.verifyTipTextVisible();
    await epsPage.verifyToolbarButtonsVisible();
    await epsPage.verifySearchInputVisible();
    await epsPage.verifyAllPageElements();
  });

  test('TC002: Should open the node form when Add Root Node is clicked', async ({ epsPage }) => {
    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.verifyNodeFormOpen();
  });

  test('TC003: Should close the node form when Cancel is clicked', async ({ epsPage }) => {
    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.verifyNodeFormOpen();
    await epsPage.cancelNodeForm();
    await epsPage.verifyNodeFormClosed();
  });

  test('TC004: Should create the Construction Projects root EPS node', async ({ epsPage }) => {
    const { constructionNodes } = getEnvData(epsData);
    const { root } = constructionNodes;
    const uniqueCode = `${root.code}-${Date.now().toString().slice(-6)}`;

    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.fillNodeForm({ code: uniqueCode, name: root.name, description: root.description });
    await epsPage.saveNodeForm();
    await epsPage.verifyNodeInTree(root.name);
  });

  test('TC005: Should create Building Construction as a child of Construction Projects', async ({ epsPage }) => {
    const { constructionNodes } = getEnvData(epsData);
    const { root, building } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);

    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.fillNodeForm({ code: `${root.code}-${suffix}`, name: root.name });
    await epsPage.saveNodeForm();
    await epsPage.verifyNodeInTree(root.name);
    await epsPage.clickAddChildNode(`${root.code}-${suffix}`);
    await epsPage.fillNodeForm({ code: `${building.code}-${suffix}`, name: building.name, description: building.description });
    await epsPage.saveNodeForm();
    await epsPage.clickExpandAll();
    await epsPage.verifyNodeInTree(building.name);
  });

  test('TC006: Should create Infrastructure Projects as a child of Construction Projects', async ({ epsPage }) => {
    const { constructionNodes } = getEnvData(epsData);
    const { root, infrastructure } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);

    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.fillNodeForm({ code: `${root.code}-${suffix}`, name: root.name });
    await epsPage.saveNodeForm();
    await epsPage.verifyNodeInTree(root.name);
    await epsPage.clickAddChildNode(`${root.code}-${suffix}`);
    await epsPage.fillNodeForm({ code: `${infrastructure.code}-${suffix}`, name: infrastructure.name, description: infrastructure.description });
    await epsPage.saveNodeForm();
    await epsPage.clickExpandAll();
    await epsPage.verifyNodeInTree(infrastructure.name);
  });

  test('TC007: Should edit an EPS node name', async ({ epsPage }) => {
    const { constructionNodes } = getEnvData(epsData);
    const { nodeToEdit } = constructionNodes;
    const uniqueCode = `${nodeToEdit.code}-${Date.now().toString().slice(-6)}`;

    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.fillNodeForm({ code: uniqueCode, name: nodeToEdit.name });
    await epsPage.saveNodeForm();
    await epsPage.verifyNodeInTree(nodeToEdit.name);
    await epsPage.editNode(uniqueCode, nodeToEdit.updatedName);
    await epsPage.verifyNodeInTree(nodeToEdit.updatedName);
  });

  test('TC008: Should delete an EPS node', async ({ epsPage }) => {
    const { constructionNodes } = getEnvData(epsData);
    const { nodeToDelete } = constructionNodes;
    const uniqueCode = `${nodeToDelete.code}-${Date.now().toString().slice(-6)}`;

    await epsPage.navigateToEPS();
    await epsPage.clickAddRootNode();
    await epsPage.fillNodeForm({ code: uniqueCode, name: nodeToDelete.name, description: nodeToDelete.description });
    await epsPage.saveNodeForm();
    await epsPage.verifyNodeInTree(nodeToDelete.name);
    await epsPage.deleteNode(uniqueCode);
    await epsPage.verifyNodeNotInTree(uniqueCode);
  });

});
