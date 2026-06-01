import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { MaterialCategoriesPage } from '../../Pages/MasterData/material-categories.page';

export const test = sideNavTest.extend<{ materialCategoriesPage: MaterialCategoriesPage }>({
  materialCategoriesPage: async ({ page }, use) => {
    await use(new MaterialCategoriesPage(page));
  },
});

export { expect };