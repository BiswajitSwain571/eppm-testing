import { test, expect } from '../../Fixtures/Plan/project-documents.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import planData from '../../Test-data/Plan/plan.data.json';

const PROJECT_ID = getEnvData(planData.projectTabs).projectId;

test.describe('Plan — Project Documents Tab', () => {
  test.beforeEach(async () => {
    Logger.testStart('Project Documents Tab Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Project Documents Tab Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Documents tab and verify URL', async ({ projectDocumentsPage, page }) => {
    await test.step('Navigate to project Documents tab', async () => {
      await projectDocumentsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify URL contains /documents', async () => {
      await expect(page).toHaveURL(/.*\/documents/);
    });
  });

  test('TC002: Should display Documents tab as active', async ({ projectDocumentsPage }) => {
    await test.step('Navigate to project Documents tab', async () => {
      await projectDocumentsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Documents tab is active', async () => {
      await projectDocumentsPage.verifyDocumentsTabActive();
    });
  });

  test('TC003: Should display Folders heading', async ({ projectDocumentsPage }) => {
    await test.step('Navigate to project Documents tab', async () => {
      await projectDocumentsPage.navigateTo(PROJECT_ID);
    });

    await test.step('Verify Folders heading is visible', async () => {
      await projectDocumentsPage.verifyFoldersHeading();
    });
  });
});
