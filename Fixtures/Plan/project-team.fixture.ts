import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectTeamPage } from '../../Pages/Plan/project-team.page';

export const test = sideNavTest.extend<{ projectTeamPage: ProjectTeamPage }>({
  projectTeamPage: async ({ page }, use) => {
    await use(new ProjectTeamPage(page));
  },
});

export { expect };
