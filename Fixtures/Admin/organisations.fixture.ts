import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { OrganisationsPage } from '../../Pages/Admin/organisations.page';

export const test = sideNavTest.extend<{ organisationsPage: OrganisationsPage }>({
  organisationsPage: async ({ page }, use) => {
    await use(new OrganisationsPage(page));
  },
});

export { expect };
