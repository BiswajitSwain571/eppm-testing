import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { RiskLibraryPage } from '../../Pages/Admin/risk-library.page';

export const test = sideNavTest.extend<{ riskLibraryPage: RiskLibraryPage }>({
  riskLibraryPage: async ({ page }, use) => {
    await use(new RiskLibraryPage(page));
  },
});

export { expect };
