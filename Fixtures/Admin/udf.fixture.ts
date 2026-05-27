import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { UDFPage } from '../../Pages/Admin/udf.page';

export const test = sideNavTest.extend<{ udfPage: UDFPage }>({
  udfPage: async ({ page }, use) => {
    await use(new UDFPage(page));
  },
});

export { expect };
