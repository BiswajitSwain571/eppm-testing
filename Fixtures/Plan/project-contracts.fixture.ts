import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectContractsPage } from '../../Pages/Plan/project-contracts.page';

export const test = sideNavTest.extend<{ projectContractsPage: ProjectContractsPage }>({
  projectContractsPage: async ({ page }, use) => {
    await use(new ProjectContractsPage(page));
  },
});

export { expect };
