import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectWbsPage } from '../../Pages/Plan/project-wbs.page';

export const test = sideNavTest.extend<{ projectWbsPage: ProjectWbsPage }>({
  projectWbsPage: async ({ page }, use) => {
    await use(new ProjectWbsPage(page));
  },
});

export { expect };
