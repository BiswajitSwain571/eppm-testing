import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { SkillLevelsPage } from '../../Pages/MasterData/skill-levels.page';

export const test = sideNavTest.extend<{ skillLevelsPage: SkillLevelsPage }>({
  skillLevelsPage: async ({ page }, use) => {
    await use(new SkillLevelsPage(page));
  },
});

export { expect };
