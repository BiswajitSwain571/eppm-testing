import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { HdsLibraryPage } from '../../Pages/Admin/hds-library.page';

export const test = sideNavTest.extend<{ hdsLibraryPage: HdsLibraryPage }>({
  hdsLibraryPage: async ({ page }, use) => {
    await use(new HdsLibraryPage(page));
  },
});

export { expect };
