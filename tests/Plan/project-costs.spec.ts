import { test, expect } from '../../Fixtures/Plan/project-costs.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Costs Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Costs Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Costs Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Costs tab and verify URL', async ({ projectCostsPage, page }) => {
    await test.step('Navigate to project Costs tab', async () => {
      await projectCostsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains tab=costs', async () => {
      await expect(page).toHaveURL(/.*tab=costs/);
    });
  });

  test('TC002: Should display Costs tab as active', async ({ projectCostsPage }) => {
    await test.step('Navigate to project Costs tab', async () => {
      await projectCostsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Costs tab is active', async () => {
      await projectCostsPage.verifyCostsTabActive();
    });
  });

  test('TC003: Should display AI Insights panel with cost summary badges', async ({ projectCostsPage }) => {
    await test.step('Navigate to project Costs tab', async () => {
      await projectCostsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify AI Insights panel and cost badges are visible', async () => {
      await projectCostsPage.verifyCostsElements();
    });
  });

  test('TC004: Should display Cost Performance Index and Cost Variance Breakdown cards', async ({ projectCostsPage }) => {
    await test.step('Navigate to project Costs tab', async () => {
      await projectCostsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify cost analysis cards are visible', async () => {
      await projectCostsPage.verifyElementVisible(projectCostsPage.costPerformanceIndexCard);
      await projectCostsPage.verifyElementVisible(projectCostsPage.costVarianceBreakdownCard);
    });
  });
});
