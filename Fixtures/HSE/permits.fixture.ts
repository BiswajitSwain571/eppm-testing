import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { PermitsPage } from '../../Pages/HSE/permits.page';

export const test = sideNavTest.extend<{ permitsPage: PermitsPage }>({
  permitsPage: async ({ page }, use) => {
    await use(new PermitsPage(page));
  },
});

export { expect };
