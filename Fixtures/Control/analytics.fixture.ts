import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { AnalyticsPage } from '../../Pages/Control/analytics.page';

export const test = sideNavTest.extend<{ analyticsPage: AnalyticsPage }>({
  analyticsPage: async ({ page }, use) => {
    await use(new AnalyticsPage(page));
  },
});

export { expect };
