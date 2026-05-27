import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { ProjectDocumentsPage } from '../../Pages/Plan/project-documents.page';

export const test = sideNavTest.extend<{ projectDocumentsPage: ProjectDocumentsPage }>({
  projectDocumentsPage: async ({ page }, use) => {
    await use(new ProjectDocumentsPage(page));
  },
});

export { expect };
