import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { CategoriesPage } from '../../Pages/MasterData/categories.page';

export const test = sideNavTest.extend<{ categoriesPage: CategoriesPage }>({
  categoriesPage: async ({ page }, use) => {
    await use(new CategoriesPage(page));
  },
});

export { expect };
