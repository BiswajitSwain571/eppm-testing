import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { WorkActivitiesPage } from '../../Pages/MasterData/work-activities.page';

export const test = sideNavTest.extend<{ workActivitiesPage: WorkActivitiesPage }>({
  workActivitiesPage: async ({ page }, use) => {
    await use(new WorkActivitiesPage(page));
  },
});

export { expect };
