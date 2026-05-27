import { test, expect } from '../../Fixtures/Plan/obs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import obsData from '../../Test-data/Plan/obs.data.json';

test.describe('Plan — OBS', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('OBS Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('OBS Test', 'COMPLETED');
  });

  test('TC001: Should navigate to OBS page and verify all page elements are present', async ({ obsPage, page }) => {
    await obsPage.navigateToOBS();
    await expect(page).toHaveURL(/.*\/obs/);
    await obsPage.verifyPageHeading();
    await obsPage.verifySectionHeading();
    await obsPage.verifyTipParagraph();
    await obsPage.verifyToolbarButtonsVisible();
    await obsPage.verifySearchInputVisible();
    await obsPage.verifyAllPageElements();
  });

  test('TC002: Should open the node form when Add Root Node is clicked', async ({ obsPage }) => {
    await obsPage.navigateToOBS();
    await obsPage.clickAddRootNode();
    await obsPage.verifyNodeFormOpen();
  });

  test('TC003: Should close the node form when Cancel is clicked', async ({ obsPage }) => {
    await obsPage.navigateToOBS();
    await obsPage.clickAddRootNode();
    await obsPage.verifyNodeFormOpen();
    await obsPage.cancelNodeForm();
    await obsPage.verifyNodeFormClosed();
  });

  test('TC004: Should create the Construction Organization root OBS node', async ({ obsPage }) => {
    const { constructionNodes } = getEnvData(obsData);
    const { root } = constructionNodes;
    const uniqueCode = `${root.code}-${Date.now().toString().slice(-6)}`;

    await obsPage.navigateToOBS();
    await obsPage.clickAddRootNode();
    await obsPage.fillNodeForm({ code: uniqueCode, name: root.name, description: root.description });
    await obsPage.saveNodeForm();
    await obsPage.verifyNodeInTree(root.name);
  });

  test('TC005: Should create Engineering Department as a child of Construction Organization', async ({ obsPage }) => {
    const { constructionNodes } = getEnvData(obsData);
    const { root, engineering } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);

    await obsPage.navigateToOBS();
    await obsPage.clickAddRootNode();
    await obsPage.fillNodeForm({ code: `${root.code}-${suffix}`, name: root.name });
    await obsPage.saveNodeForm();
    await obsPage.verifyNodeInTree(root.name);
    await obsPage.clickAddChildNode(`${root.code}-${suffix}`);
    await obsPage.fillNodeForm({ code: `${engineering.code}-${suffix}`, name: engineering.name, description: engineering.description });
    await obsPage.saveNodeForm();
    await obsPage.verifyNodeInTree(engineering.name);
  });

  test('TC006: Should create Project Management as a child of Construction Organization', async ({ obsPage }) => {
    const { constructionNodes } = getEnvData(obsData);
    const { root, projectManagement } = constructionNodes;
    const suffix = Date.now().toString().slice(-6);

    await obsPage.navigateToOBS();
    await obsPage.clickAddRootNode();
    await obsPage.fillNodeForm({ code: `${root.code}-${suffix}`, name: root.name });
    await obsPage.saveNodeForm();
    await obsPage.verifyNodeInTree(root.name);
    await obsPage.clickAddChildNode(`${root.code}-${suffix}`);
    await obsPage.fillNodeForm({ code: `${projectManagement.code}-${suffix}`, name: projectManagement.name, description: projectManagement.description });
    await obsPage.saveNodeForm();
    await obsPage.verifyNodeInTree(projectManagement.name);
  });

  test('TC007: Should delete an OBS node', async ({ obsPage }) => {
    const { constructionNodes } = getEnvData(obsData);
    const { nodeToDelete } = constructionNodes;
    const uniqueCode = `${nodeToDelete.code}-${Date.now().toString().slice(-6)}`;

    await obsPage.navigateToOBS();
    await obsPage.clickAddRootNode();
    await obsPage.fillNodeForm({ code: uniqueCode, name: nodeToDelete.name, description: nodeToDelete.description });
    await obsPage.saveNodeForm();
    await obsPage.verifyNodeInTree(nodeToDelete.name);
    await obsPage.deleteNode(uniqueCode);
    await obsPage.verifyNodeNotInTree(uniqueCode);
  });
});
