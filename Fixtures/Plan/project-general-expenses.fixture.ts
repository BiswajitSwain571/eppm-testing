import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectGeneralExpensesPage } from '../../Pages/Plan/project-general-expenses.page';

export const test = sideNavTest.extend<{ projectGeneralExpensesPage: ProjectGeneralExpensesPage }>({
  projectGeneralExpensesPage: async ({ page }, use) => {
    await use(new ProjectGeneralExpensesPage(page));
  },
});

export { expect };
