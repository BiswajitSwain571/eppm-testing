import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { IntegrationsPage } from '../../Pages/Admin/integrations.page';

export const test = sideNavTest.extend<{ integrationsPage: IntegrationsPage }>({
  integrationsPage: async ({ page }, use) => {
    await use(new IntegrationsPage(page));
  },
});

export { expect };
