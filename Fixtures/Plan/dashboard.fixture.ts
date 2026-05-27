import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { DashboardPage } from '../../Pages/Plan/dashboard.page';

export const test = sideNavTest.extend<{ dashboardPage: DashboardPage }>({
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
});

export { expect };
