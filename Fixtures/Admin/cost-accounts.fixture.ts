import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { CostAccountsPage } from '../../Pages/Admin/cost-accounts.page';

export const test = sideNavTest.extend<{ costAccountsPage: CostAccountsPage }>({
  costAccountsPage: async ({ page }, use) => {
    await use(new CostAccountsPage(page));
  },
});

export { expect };
