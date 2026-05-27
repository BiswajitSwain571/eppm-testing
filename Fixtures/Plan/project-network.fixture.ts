import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectNetworkPage } from '../../Pages/Plan/project-network.page';

export const test = sideNavTest.extend<{ projectNetworkPage: ProjectNetworkPage }>({
  projectNetworkPage: async ({ page }, use) => {
    await use(new ProjectNetworkPage(page));
  },
});

export { expect };
