import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { UserAccessPage } from '../../Pages/Admin/user-access.page';

export const test = sideNavTest.extend<{ userAccessPage: UserAccessPage }>({
  userAccessPage: async ({ page }, use) => {
    await use(new UserAccessPage(page));
  },
});

export { expect };
