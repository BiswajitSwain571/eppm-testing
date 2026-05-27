import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { NotificationsPage } from '../../Pages/Admin/notifications.page';

export const test = sideNavTest.extend<{ notificationsPage: NotificationsPage }>({
  notificationsPage: async ({ page }, use) => {
    await use(new NotificationsPage(page));
  },
});

export { expect };
