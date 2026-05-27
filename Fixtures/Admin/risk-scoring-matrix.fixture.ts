import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { RiskScoringMatrixPage } from '../../Pages/Admin/risk-scoring-matrix.page';

export const test = sideNavTest.extend<{ riskScoringMatrixPage: RiskScoringMatrixPage }>({
  riskScoringMatrixPage: async ({ page }, use) => {
    await use(new RiskScoringMatrixPage(page));
  },
});

export { expect };
