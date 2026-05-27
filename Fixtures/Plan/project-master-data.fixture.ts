import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectMasterDataPage } from '../../Pages/Plan/project-master-data.page';

export const test = sideNavTest.extend<{ projectMasterDataPage: ProjectMasterDataPage }>({
  projectMasterDataPage: async ({ page }, use) => {
    await use(new ProjectMasterDataPage(page));
  },
});

export { expect };
