import { test, expect } from '../../Fixtures/Admin/admin.fixture';
import { Logger } from '../../Helpers/logger';
test.describe('Admin — Risk Scoring Matrix', () => {
  test.beforeEach(async () => {
    Logger.testStart('Risk Scoring Matrix Test');
  });

  test.afterEach(async () => {
    Logger.testEnd('Risk Scoring Matrix Test', 'COMPLETED');
  });

  test('TC001: Should navigate to Risk Scoring Matrix page and verify URL', async ({ riskScoringMatrixPage, page }) => {
    await test.step('Navigate to Risk Scoring Matrix page', async () => {
      await riskScoringMatrixPage.navigateToRiskScoringMatrix();
    });

    await test.step('Verify URL contains /admin/risk-scoring-matrix', async () => {
      await expect(page).toHaveURL(/.*\/admin\/risk-scoring-matrix/);
    });
  });

  test('TC002: Should display correct page heading and subtitle', async ({ riskScoringMatrixPage }) => {
    await test.step('Navigate to Risk Scoring Matrix page', async () => {
      await riskScoringMatrixPage.navigateToRiskScoringMatrix();
    });

    await test.step('Verify page heading is "Risk Scoring Matrix"', async () => {
      await riskScoringMatrixPage.verifyPageHeading();
    });

    await test.step('Verify subtitle contains "Configure the Probability Ã— Impact scoring matrix"', async () => {
      await riskScoringMatrixPage.verifyPageSubtitle();
    });
  });

  test('TC003: Should display the project picker select', async ({ riskScoringMatrixPage }) => {
    await test.step('Navigate to Risk Scoring Matrix page', async () => {
      await riskScoringMatrixPage.navigateToRiskScoringMatrix();
    });

    await test.step('Verify project picker dropdown is visible', async () => {
      await riskScoringMatrixPage.verifyProjectSelectVisible();
    });
  });

  test('TC004: Should verify all Risk Scoring Matrix page elements are present', async ({ riskScoringMatrixPage }) => {
    await test.step('Navigate to Risk Scoring Matrix page', async () => {
      await riskScoringMatrixPage.navigateToRiskScoringMatrix();
    });

    await test.step('Verify all page elements: heading, subtitle and project select', async () => {
      await riskScoringMatrixPage.verifyAllPageElements();
    });
  });
});
