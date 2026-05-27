import { test as sideNavTest, expect } from '../Navigation/side-nav.fixture';
import { AskAiPage } from '../../Pages/Shared/ask-ai.page';

export const test = sideNavTest.extend<{ askAiPage: AskAiPage }>({
  askAiPage: async ({ page }, use) => {
    await use(new AskAiPage(page));
  },
});

export { expect };
