import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { TableComponent } from '../../Pages/Shared/table.component';

export const test = sideNavTest.extend<{ tableComponent: TableComponent }>({
  tableComponent: async ({ page }, use) => {
    await use(new TableComponent(page));
  },
});

export { expect };
