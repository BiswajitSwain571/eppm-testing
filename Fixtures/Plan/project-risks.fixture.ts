import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectRisksPage } from '../../Pages/Plan/project-risks.page';

export const test = sideNavTest.extend<{ projectRisksPage: ProjectRisksPage }>({
  projectRisksPage: async ({ page }, use) => {
    await use(new ProjectRisksPage(page));
  },
});

export { expect };
