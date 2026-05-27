import { test, expect } from '../../Fixtures/Plan/project-risks.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Risks Tab', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Project Risks Tab Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Risks Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Risks tab and verify URL', async ({ projectRisksPage, page }) => {
    await test.step('Navigate to project Risks tab', async () => {
      await projectRisksPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /risks', async () => {
      await expect(page).toHaveURL(/.*\/risks/);
    });
  });

  test('TC002: Should display Risks tab as active', async ({ projectRisksPage }) => {
    await test.step('Navigate to project Risks tab', async () => {
      await projectRisksPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Risks tab is active', async () => {
      await projectRisksPage.verifyRisksTabActive();
    });
  });

  test('TC003: Should display Risk Register heading and action buttons', async ({ projectRisksPage }) => {
    await test.step('Navigate to project Risks tab', async () => {
      await projectRisksPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Risk Register elements are visible', async () => {
      await projectRisksPage.verifyRiskRegisterElements();
    });
  });

  test('TC004: Should display risk rating category cards', async ({ projectRisksPage }) => {
    await test.step('Navigate to project Risks tab', async () => {
      await projectRisksPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify CRIMSON, RED, AMBER, GREEN and OPPORTUNITY risk categories are visible', async () => {
      await projectRisksPage.verifyRiskRatingCategories();
    });
  });

  test('TC005: Should display AI Insights panel with risk summary', async ({ projectRisksPage }) => {
    await test.step('Navigate to project Risks tab', async () => {
      await projectRisksPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify AI Insights panel is visible', async () => {
      await projectRisksPage.verifyElementVisible(projectRisksPage.aiInsightsPanel);
    });
  });
});
