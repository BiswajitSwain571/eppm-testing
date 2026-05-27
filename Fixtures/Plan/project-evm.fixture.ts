import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectEvmPage } from '../../Pages/Plan/project-evm.page';

export const test = sideNavTest.extend<{ projectEvmPage: ProjectEvmPage }>({
  projectEvmPage: async ({ page }, use) => {
    await use(new ProjectEvmPage(page));
  },
});

export { expect };
