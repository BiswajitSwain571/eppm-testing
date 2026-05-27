import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectCategoriesPage } from '../../Pages/MasterData/project-categories.page';

export const test = sideNavTest.extend<{ projectCategoriesPage: ProjectCategoriesPage }>({
  projectCategoriesPage: async ({ page }, use) => {
    await use(new ProjectCategoriesPage(page));
  },
});

export { expect };
