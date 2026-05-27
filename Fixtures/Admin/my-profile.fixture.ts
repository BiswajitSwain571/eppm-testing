import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { MyProfilePage } from '../../Pages/Admin/my-profile.page';

export const test = sideNavTest.extend<{ myProfilePage: MyProfilePage }>({
  myProfilePage: async ({ page }, use) => {
    await use(new MyProfilePage(page));
  },
});

export { expect };
