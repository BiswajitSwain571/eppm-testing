import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectCapacityUtilPage } from '../../Pages/Plan/project-capacity-util.page';

export const test = sideNavTest.extend<{ projectCapacityUtilPage: ProjectCapacityUtilPage }>({
  projectCapacityUtilPage: async ({ page }, use) => {
    await use(new ProjectCapacityUtilPage(page));
  },
});

export { expect };
