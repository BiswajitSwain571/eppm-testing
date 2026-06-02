import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectMaterialConsumptionPage } from '../../Pages/Plan/project-material-consumption.page';

export const test = sideNavTest.extend<{ projectMaterialConsumptionPage: ProjectMaterialConsumptionPage }>({
  projectMaterialConsumptionPage: async ({ page }, use) => {
    await use(new ProjectMaterialConsumptionPage(page));
  },
});

export { expect };