import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { SkillsPage } from '../../Pages/MasterData/skills.page';

export const test = sideNavTest.extend<{ skillsPage: SkillsPage }>({
  skillsPage: async ({ page }, use) => {
    await use(new SkillsPage(page));
  },
});

export { expect };
