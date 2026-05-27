import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectGisPage } from '../../Pages/Plan/project-gis.page';

export const test = sideNavTest.extend<{ projectGisPage: ProjectGisPage }>({
  projectGisPage: async ({ page }, use) => {
    await use(new ProjectGisPage(page));
  },
});

export { expect };
