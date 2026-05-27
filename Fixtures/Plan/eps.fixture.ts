import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { EPSPage } from '../../Pages/Plan/eps.page';

export const test = sideNavTest.extend<{ epsPage: EPSPage }>({
  epsPage: async ({ page }, use) => {
    await use(new EPSPage(page));
  },
});

export { expect };
