import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectResourcesPage } from '../../Pages/Plan/project-resources.page';

export const test = sideNavTest.extend<{ projectResourcesPage: ProjectResourcesPage }>({
  projectResourcesPage: async ({ page }, use) => {
    await use(new ProjectResourcesPage(page));
  },
});

export { expect };
