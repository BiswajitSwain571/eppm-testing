import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { WorkflowReferencePage } from '../../Pages/HSE/workflow-reference.page';

export const test = sideNavTest.extend<{ workflowReferencePage: WorkflowReferencePage }>({
  workflowReferencePage: async ({ page }, use) => {
    await use(new WorkflowReferencePage(page));
  },
});

export { expect };
