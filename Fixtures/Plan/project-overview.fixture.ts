import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectOverviewPage } from '../../Pages/Plan/project-overview.page';

export const test = sideNavTest.extend<{ projectOverviewPage: ProjectOverviewPage }>({
  projectOverviewPage: async ({ page }, use) => {
    await use(new ProjectOverviewPage(page));
  },
});

export { expect };
