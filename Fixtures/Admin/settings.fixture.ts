import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { SettingsPage } from '../../Pages/Admin/settings.page';

export const test = sideNavTest.extend<{ settingsPage: SettingsPage }>({
  settingsPage: async ({ page }, use) => {
    await use(new SettingsPage(page));
  },
});

export { expect };
