import { test as loginTest, expect } from '../Login/login.fixture';
import { SideNavPage } from '../../Pages/Navigation/side-nav.page';

// Chains from loginTest → inherits loginPage
export const test = loginTest.extend<{ sideNavPage: SideNavPage }>({
  sideNavPage: async ({ page }, use) => {
    await use(new SideNavPage(page));
  },
});

export { expect };
