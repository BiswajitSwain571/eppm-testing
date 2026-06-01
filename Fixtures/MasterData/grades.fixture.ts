import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { GradesPage } from '../../Pages/MasterData/grades.page';

export const test = sideNavTest.extend<{ gradesPage: GradesPage }>({
  gradesPage: async ({ page }, use) => {
    await use(new GradesPage(page));
  },
});

export { expect };