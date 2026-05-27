import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectBoqPage } from '../../Pages/Plan/project-boq.page';

export const test = sideNavTest.extend<{ projectBoqPage: ProjectBoqPage }>({
  projectBoqPage: async ({ page }, use) => {
    await use(new ProjectBoqPage(page));
  },
});

export { expect };
