import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { UnitRateMasterPage } from '../../Pages/Admin/unit-rate-master.page';

export const test = sideNavTest.extend<{ unitRateMasterPage: UnitRateMasterPage }>({
  unitRateMasterPage: async ({ page }, use) => {
    await use(new UnitRateMasterPage(page));
  },
});

export { expect };
