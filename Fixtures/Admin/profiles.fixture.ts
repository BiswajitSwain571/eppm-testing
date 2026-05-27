import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProfilesPage } from '../../Pages/Admin/profiles.page';

export const test = sideNavTest.extend<{ profilesPage: ProfilesPage }>({
  profilesPage: async ({ page }, use) => {
    await use(new ProfilesPage(page));
  },
});

export { expect };
