import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { SubcontractorPage } from '../../Pages/MasterData/subcontractor.page';

export const test = sideNavTest.extend<{ subcontractorPage: SubcontractorPage }>({
  subcontractorPage: async ({ page }, use) => {
    await use(new SubcontractorPage(page));
  },
});

export { expect };
