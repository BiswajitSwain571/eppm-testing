import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { DashboardsPage } from '../../Pages/Plan/dashboards.page';

export const test = sideNavTest.extend<{ dashboardsPage: DashboardsPage }>({
  dashboardsPage: async ({ page }, use) => {
    await use(new DashboardsPage(page));
  },
});

export { expect };
