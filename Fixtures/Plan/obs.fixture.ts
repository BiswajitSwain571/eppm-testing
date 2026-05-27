import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { OBSPage } from '../../Pages/Plan/obs.page';

export const test = sideNavTest.extend<{ obsPage: OBSPage }>({
  obsPage: async ({ page }, use) => {
    await use(new OBSPage(page));
  },
});

export { expect };
