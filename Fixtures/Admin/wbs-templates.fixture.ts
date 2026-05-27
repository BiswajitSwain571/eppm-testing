import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { WBSTemplatesPage } from '../../Pages/Admin/wbs-templates.page';

export const test = sideNavTest.extend<{ wbsTemplatesPage: WBSTemplatesPage }>({
  wbsTemplatesPage: async ({ page }, use) => {
    await use(new WBSTemplatesPage(page));
  },
});

export { expect };
