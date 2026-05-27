import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { EmploymentTypesPage } from '../../Pages/MasterData/employment-types.page';

export const test = sideNavTest.extend<{ employmentTypesPage: EmploymentTypesPage }>({
  employmentTypesPage: async ({ page }, use) => {
    await use(new EmploymentTypesPage(page));
  },
});

export { expect };
