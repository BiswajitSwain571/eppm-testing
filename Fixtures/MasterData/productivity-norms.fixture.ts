import { test as waTest, expect } from './work-activities.fixture';
import { ProductivityNormsPage } from '../../Pages/MasterData/productivity-norms.page';

export const test = waTest.extend<{ productivityNormsPage: ProductivityNormsPage }>({
  productivityNormsPage: async ({ page }, use) => {
    await use(new ProductivityNormsPage(page));
  },
});

export { expect };