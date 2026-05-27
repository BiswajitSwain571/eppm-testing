import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { UsersPage } from '../../Pages/Admin/users.page';

export const test = sideNavTest.extend<{ usersPage: UsersPage }>({
  usersPage: async ({ page }, use) => {
    await use(new UsersPage(page));
  },
});

export { expect };
