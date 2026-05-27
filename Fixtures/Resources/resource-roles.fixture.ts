import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ResourceRolesPage } from '../../Pages/Resources/resource-roles.page';

export const test = sideNavTest.extend<{ resourceRolesPage: ResourceRolesPage }>({
  resourceRolesPage: async ({ page }, use) => {
    await use(new ResourceRolesPage(page));
  },
});

export { expect };
