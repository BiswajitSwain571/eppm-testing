import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { RiskCategoriesPage } from '../../Pages/Admin/risk-categories.page';

export const test = sideNavTest.extend<{ riskCategoriesPage: RiskCategoriesPage }>({
  riskCategoriesPage: async ({ page }, use) => {
    await use(new RiskCategoriesPage(page));
  },
});

export { expect };
