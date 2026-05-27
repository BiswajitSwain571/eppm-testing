import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectCostsPage } from '../../Pages/Plan/project-costs.page';

export const test = sideNavTest.extend<{ projectCostsPage: ProjectCostsPage }>({
  projectCostsPage: async ({ page }, use) => {
    await use(new ProjectCostsPage(page));
  },
});

export { expect };
