import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProductivityNormsPage } from '../../Pages/Admin/productivity-norms.page';

export const test = sideNavTest.extend<{ productivityNormsPage: ProductivityNormsPage }>({
  productivityNormsPage: async ({ page }, use) => {
    await use(new ProductivityNormsPage(page));
  },
});

export { expect };
