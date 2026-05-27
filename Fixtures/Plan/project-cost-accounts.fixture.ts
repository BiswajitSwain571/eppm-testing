import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectCostAccountsPage } from '../../Pages/Plan/project-cost-accounts.page';

export const test = sideNavTest.extend<{ projectCostAccountsPage: ProjectCostAccountsPage }>({
  projectCostAccountsPage: async ({ page }, use) => {
    await use(new ProjectCostAccountsPage(page));
  },
});

export { expect };
