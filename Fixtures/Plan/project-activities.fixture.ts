import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectActivitiesPage } from '../../Pages/Plan/project-activities.page';

export const test = sideNavTest.extend<{ projectActivitiesPage: ProjectActivitiesPage }>({
  projectActivitiesPage: async ({ page }, use) => {
    await use(new ProjectActivitiesPage(page));
  },
});

export { expect };
