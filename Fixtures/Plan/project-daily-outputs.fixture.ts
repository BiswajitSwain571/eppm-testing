import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectDailyOutputsPage } from '../../Pages/Plan/project-daily-outputs.page';

export const test = sideNavTest.extend<{ projectDailyOutputsPage: ProjectDailyOutputsPage }>({
  projectDailyOutputsPage: async ({ page }, use) => {
    await use(new ProjectDailyOutputsPage(page));
  },
});

export { expect };
