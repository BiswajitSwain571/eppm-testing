import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectPeriodPerformancePage } from '../../Pages/Plan/project-period-performance.page';

export const test = sideNavTest.extend<{ projectPeriodPerformancePage: ProjectPeriodPerformancePage }>({
  projectPeriodPerformancePage: async ({ page }, use) => {
    await use(new ProjectPeriodPerformancePage(page));
  },
});

export { expect };
