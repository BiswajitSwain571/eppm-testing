import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { QCPage } from '../../Pages/Plan/qc.page';

export const test = sideNavTest.extend<{ qcPage: QCPage }>({
  qcPage: async ({ page }, use) => {
    await use(new QCPage(page));
  },
});

export { expect };
