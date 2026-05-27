import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectGanttPage } from '../../Pages/Plan/project-gantt.page';

export const test = sideNavTest.extend<{ projectGanttPage: ProjectGanttPage }>({
  projectGanttPage: async ({ page }, use) => {
    await use(new ProjectGanttPage(page));
  },
});

export { expect };
