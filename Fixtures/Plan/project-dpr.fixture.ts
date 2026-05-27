import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectDprPage } from '../../Pages/Plan/project-dpr.page';

export const test = sideNavTest.extend<{ projectDprPage: ProjectDprPage }>({
  projectDprPage: async ({ page }, use) => {
    await use(new ProjectDprPage(page));
  },
});

export { expect };
