import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { CalendarsPage } from '../../Pages/Execute/calendars.page';

export const test = sideNavTest.extend<{ calendarsPage: CalendarsPage }>({
  calendarsPage: async ({ page }, use) => {
    await use(new CalendarsPage(page));
  },
});

export { expect };
