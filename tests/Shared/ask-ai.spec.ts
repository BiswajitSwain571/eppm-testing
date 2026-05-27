import { mergeTests } from '@playwright/test';
import { test as askAiTest, expect } from '../../Fixtures/Shared/ask-ai.fixture';
import { test as usersTest } from '../../Fixtures/Admin/users.fixture';
import { Logger } from '../../Helpers/logger';
import { getEnvData } from '../../Helpers/Environment/env.data.utility';
import loginData from '../../Test-data/Login/login.data.json';

// Merge ask-ai fixture with a page fixture so both are available in tests
const test = mergeTests(askAiTest, usersTest);

test.describe('Shared — Ask AI Panel', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    Logger.testStart('Ask AI Test');
    await loginPage.navigateToLoginPage();
    await loginPage.verifyLoginPageLoaded();
    const { username, password } = getEnvData(loginData.validCredentials);
    await loginPage.login(username, password);
    await page.waitForLoadState('load', { timeout: 15000 });
  });

  test.afterEach(async () => {
    Logger.testEnd('Ask AI Test', 'COMPLETED');
  });

  test('TC001: Should display Ask AI button on every authenticated page', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page', async () => {
      await usersPage.navigateToUsers();
    });

    await test.step('Verify Ask AI button is visible in the page header', async () => {
      await askAiPage.verifyAskAiButtonVisible();
    });
  });

  test('TC002: Should open the Ask AI panel when button is clicked', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page', async () => {
      await usersPage.navigateToUsers();
    });

    await test.step('Click the Ask AI button', async () => {
      await askAiPage.openPanel();
    });

    await test.step('Verify the panel is open', async () => {
      await askAiPage.verifyPanelOpen();
    });
  });

  test('TC003: Should display the correct panel title "Bipros AI"', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify panel title is "Bipros AI"', async () => {
      await askAiPage.verifyPanelTitle();
    });
  });

  test('TC004: Should display Maximize, Collapse, and Close buttons in the panel header', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify all three header control buttons are visible', async () => {
      await askAiPage.verifyPanelHeaderButtons();
    });
  });

  test('TC005: Should display the empty state prompt when no messages have been sent', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify empty state guidance text is shown', async () => {
      await askAiPage.verifyEmptyState();
    });
  });

  test('TC006: Should display the input area — attach, voice, textarea, and send button', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify all input area elements are visible', async () => {
      await askAiPage.verifyInputArea();
    });
  });

  test('TC007: Should have the send button disabled when the message input is empty', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify send button is disabled with empty input', async () => {
      await askAiPage.verifySendButtonDisabledWhenEmpty();
    });
  });

  test('TC008: Should enable the send button when text is typed', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Type a message and verify send button becomes enabled', async () => {
      await askAiPage.verifySendButtonEnabledWhenTyped();
    });
  });

  test('TC009: Should accept text input in the message textarea', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Type a message and verify it is accepted', async () => {
      await askAiPage.verifyMessageInputAcceptsText('Which projects have the worst CPI this month?');
    });
  });

  test('TC010: Should close the panel when the Close button is clicked', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify panel is open', async () => {
      await askAiPage.verifyPanelOpen();
    });

    await test.step('Click the Close button', async () => {
      await askAiPage.closePanel();
    });

    await test.step('Verify panel is closed', async () => {
      await askAiPage.verifyPanelClosed();
    });
  });

  test('TC011: Should verify all Ask AI panel elements in one pass', async ({ askAiPage, usersPage }) => {
    await test.step('Navigate to Users page and open Ask AI panel', async () => {
      await usersPage.navigateToUsers();
      await askAiPage.openPanel();
    });

    await test.step('Verify all panel elements: title, header buttons, empty state, input area', async () => {
      await askAiPage.verifyAllPanelElements();
    });
  });
});
