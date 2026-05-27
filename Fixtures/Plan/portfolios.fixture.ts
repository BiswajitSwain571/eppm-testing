import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { PortfoliosPage } from '../../Pages/Plan/portfolios.page';

export const test = sideNavTest.extend<{ portfoliosPage: PortfoliosPage }>({
  portfoliosPage: async ({ page }, use) => {
    await use(new PortfoliosPage(page));
  },
});

export { expect };
