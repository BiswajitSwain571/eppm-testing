import { mergeTests } from '@playwright/test';
import { test as askAiTest, expect } from '../../Fixtures/Shared/ask-ai.fixture';
import { test as usersTest } from '../../Fixtures/Admin/users.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';
import askAiData from '../../Test-data/Shared/ask-ai.data.json';

const test = mergeTests(askAiTest, usersTest);

// Global questions are environment-keyed; page list is environment-independent
const globalData = getEnvData(askAiData.global);
const pages      = askAiData.pages;

// ─────────────────────────────────────────────────────────────────────────────
// Shared login helper used by both describe blocks
// ─────────────────────────────────────────────────────────────────────────────
async function loginAndWait({ loginPage, page }: { loginPage: any; page: any }): Promise<void> {
  await loginPage.navigateToLoginPage();
  await loginPage.verifyLoginPageLoaded();
  const { username, password } = getEnvData(loginData.validCredentials);
  await loginPage.login(username, password);
  await page.waitForLoadState('load', { timeout: 15_000 });
}

// ─────────────────────────────────────────────────────────────────────────────
// SUITE 1 — Global questions (tested on the Admin › Users page as a stable anchor)
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Ask AI — Global (Portfolio Level)', () => {
  test.beforeEach(async ({ loginPage, page, usersPage, askAiPage }) => {
    Logger.testStart('Ask AI Global Test');
    await loginAndWait({ loginPage, page });
    await usersPage.navigateToUsers();
    await askAiPage.openPanel();
  });

  test.afterEach(async () => {
    Logger.testEnd('Ask AI Global Test', 'COMPLETED');
  });

  test('TC001: Should display global suggestion chips in the empty state', async ({ askAiPage }) => {
    await test.step('Verify each global suggestion chip is visible', async () => {
      await askAiPage.verifySuggestions(globalData.suggestions);
    });
  });

  test('TC002: Should populate the input when a global suggestion chip is clicked', async ({ askAiPage }) => {
    await test.step('Click the first global suggestion chip and verify the input is populated', async () => {
      await askAiPage.verifySuggestionPopulatesInput(globalData.suggestions[0]);
    });
  });

  for (const q of globalData.questions) {
    test(`TC0${(globalData.questions.indexOf(q) + 3).toString().padStart(2, '0')}: ${q.id} — ${q.description}`, async ({ askAiPage }) => {
      await test.step(`Send question: "${q.question}"`, async () => {
        await askAiPage.sendQuestionAndWaitForResponse(q.question);
      });

      await test.step('Verify the user message appears in the chat thread', async () => {
        await askAiPage.verifyUserMessageInChat(q.question);
      });

      await test.step(`Verify AI response contains expected keywords: ${q.expectedKeywords.join(', ')}`, async () => {
        await askAiPage.verifyResponseContains(q.expectedKeywords);
      });
    });
  }
});

// ─────────────────────────────────────────────────────────────────────────────
// SUITE 2 — Page-by-page context tests
// For each page: navigate → open panel → verify suggestions → ask questions
// ─────────────────────────────────────────────────────────────────────────────
for (const pageConfig of pages) {
  test.describe(`Ask AI — ${pageConfig.name}`, () => {
    test.beforeEach(async ({ loginPage, page, askAiPage }) => {
      Logger.testStart(`Ask AI: ${pageConfig.name}`);
      await loginAndWait({ loginPage, page });
      await page.goto(pageConfig.url);
      await page.waitForLoadState('load', { timeout: 15_000 });
      await askAiPage.openPanel();
    });

    test.afterEach(async () => {
      Logger.testEnd(`Ask AI: ${pageConfig.name}`, 'COMPLETED');
    });

    test('TC001: Should display page-specific suggestion chips', async ({ askAiPage }) => {
      await test.step(`Verify suggestion chips for ${pageConfig.name}`, async () => {
        await askAiPage.verifySuggestions(pageConfig.suggestions);
      });
    });

    test('TC002: Should populate the input when a suggestion chip is clicked', async ({ askAiPage }) => {
      await test.step('Click the first suggestion chip and verify the input', async () => {
        await askAiPage.verifySuggestionPopulatesInput(pageConfig.suggestions[0]);
      });
    });

    for (const q of pageConfig.questions) {
      test(`TC0${(pageConfig.questions.indexOf(q) + 3).toString().padStart(2, '0')}: ${q.id} — ${q.description}`, async ({ askAiPage }) => {
        await test.step(`Send question: "${q.question}"`, async () => {
          await askAiPage.sendQuestionAndWaitForResponse(q.question);
        });

        await test.step('Verify the user message appears in the chat thread', async () => {
          await askAiPage.verifyUserMessageInChat(q.question);
        });

        await test.step(`Verify AI response contains: ${q.expectedKeywords.join(', ')}`, async () => {
          await askAiPage.verifyResponseContains(q.expectedKeywords);
        });
      });
    }
  });
}
