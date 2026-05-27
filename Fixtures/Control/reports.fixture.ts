import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ReportsPage } from '../../Pages/Control/reports.page';

export const test = sideNavTest.extend<{ reportsPage: ReportsPage }>({
  reportsPage: async ({ page }, use) => {
    await use(new ReportsPage(page));
  },
});

export { expect };
