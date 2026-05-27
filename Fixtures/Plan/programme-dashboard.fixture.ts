import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProgrammeDashboardPage } from '../../Pages/Plan/programme-dashboard.page';

export const test = sideNavTest.extend<{ programmeDashboardPage: ProgrammeDashboardPage }>({
  programmeDashboardPage: async ({ page }, use) => {
    await use(new ProgrammeDashboardPage(page));
  },
});

export { expect };
