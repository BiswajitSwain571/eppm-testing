import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectsPage } from '../../Pages/Plan/projects.page';

export const test = sideNavTest.extend<{ projectsPage: ProjectsPage }>({
  projectsPage: async ({ page }, use) => {
    await use(new ProjectsPage(page));
  },
});

export { expect };
