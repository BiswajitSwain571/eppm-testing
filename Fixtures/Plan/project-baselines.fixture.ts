import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectBaselinesPage } from '../../Pages/Plan/project-baselines.page';

export const test = sideNavTest.extend<{ projectBaselinesPage: ProjectBaselinesPage }>({
  projectBaselinesPage: async ({ page }, use) => {
    await use(new ProjectBaselinesPage(page));
  },
});

export { expect };
