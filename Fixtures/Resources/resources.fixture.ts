import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ResourcesPage } from '../../Pages/Resources/resources.page';

export const test = sideNavTest.extend<{ resourcesPage: ResourcesPage }>({
  resourcesPage: async ({ page }, use) => {
    await use(new ResourcesPage(page));
  },
});

export { expect };
