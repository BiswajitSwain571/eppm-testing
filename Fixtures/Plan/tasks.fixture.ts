import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { TasksPage } from '../../Pages/Plan/tasks.page';

export const test = sideNavTest.extend<{ tasksPage: TasksPage }>({
  tasksPage: async ({ page }, use) => {
    await use(new TasksPage(page));
  },
});

export { expect };
