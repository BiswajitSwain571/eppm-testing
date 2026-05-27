import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ResourceTypesPage } from '../../Pages/Resources/resource-types.page';

export const test = sideNavTest.extend<{ resourceTypesPage: ResourceTypesPage }>({
  resourceTypesPage: async ({ page }, use) => {
    await use(new ResourceTypesPage(page));
  },
});

export { expect };
