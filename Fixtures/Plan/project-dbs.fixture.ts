import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectDbsPage } from '../../Pages/Plan/project-dbs.page';

export const test = sideNavTest.extend<{ projectDbsPage: ProjectDbsPage }>({
  projectDbsPage: async ({ page }, use) => {
    await use(new ProjectDbsPage(page));
  },
});

export { expect };
