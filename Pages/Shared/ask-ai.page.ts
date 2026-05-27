import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class AskAiPage extends BasePage {
  // ── Trigger (present on every authenticated page) ─────────────────────────
  readonly askAiButton: Locator;

  // ── Panel container ───────────────────────────────────────────────────────
  // Anchored by the two buttons that are unique to this panel
  readonly panel: Locator;

  // ── Panel header ──────────────────────────────────────────────────────────
  readonly panelTitle: Locator;        // "Bipros AI"
  readonly maximizeButton: Locator;    // title="Maximize"
  readonly collapseButton: Locator;    // title="Collapse"
  readonly closeButton: Locator;       // title="Close (Esc)"

  // ── Messages area ─────────────────────────────────────────────────────────
  readonly messagesArea: Locator;
  readonly emptyStateText: Locator;    // prompt shown when no message has been sent

  // ── Input area ────────────────────────────────────────────────────────────
  readonly attachImageButton: Locator; // title="Attach image" (disabled until image selected)
  readonly voiceInputButton: Locator;  // title="Voice input"
  readonly messageInput: Locator;      // textarea
  readonly sendButton: Locator;        // send icon button (disabled when input is empty)

  // ── Agent interaction (populated once a conversation starts) ──────────
  // NOTE: verify these selectors against the actual DOM before running agent tests
  readonly suggestionChips: Locator;   // clickable question chips shown in empty state
  readonly userMessages: Locator;      // user message bubbles in the chat thread
  readonly aiMessages: Locator;        // AI response bubbles in the chat thread
  readonly typingIndicator: Locator;   // streaming / loading indicator while AI responds

  constructor(page: Page) {
    super(page);

    this.askAiButton = page.locator('button', { hasText: 'Ask AI' });

    // The panel is identified by the unique combination of its control buttons
    this.panel = page.locator('div').filter({
      has: page.locator('button[title="Maximize"]'),
    }).filter({
      has: page.locator('button[title="Close (Esc)"]'),
    });

    this.panelTitle       = this.panel.locator('span.font-semibold', { hasText: 'Bipros AI' });
    this.maximizeButton   = this.panel.locator('button[title="Maximize"]');
    this.collapseButton   = this.panel.locator('button[title="Collapse"]');
    this.closeButton      = this.panel.locator('button[title="Close (Esc)"]');

    this.messagesArea     = this.panel.locator('div.overflow-y-auto');
    this.emptyStateText   = this.panel.locator('p', { hasText: 'Ask me about cost variance' });

    this.attachImageButton = this.panel.locator('button[title="Attach image"]');
    this.voiceInputButton  = this.panel.locator('button[title="Voice input"]');
    this.messageInput      = this.panel.locator('textarea');
    this.sendButton        = this.panel.locator('button').filter({
      has: page.locator('svg.lucide-send'),
    });

    // Suggestion chips rendered in the empty state before any message is sent
    this.suggestionChips = this.messagesArea.locator('button');

    // Chat message bubbles — selectors may need tuning against the actual DOM
    this.userMessages    = this.messagesArea.locator('[class*="user"]');
    this.aiMessages      = this.messagesArea.locator('[class*="assistant"], [class*="bot"], [class*="ai-"]');
    this.typingIndicator = this.panel.locator('[class*="typing"], [class*="loading"], [class*="animate-spin"]');
  }

  // ── Open / close ──────────────────────────────────────────────────────────
  async openPanel(): Promise<void> {
    await this.click(this.askAiButton);
    await this.page.waitForTimeout(500);
  }

  async closePanel(): Promise<void> {
    await this.click(this.closeButton);
    await this.page.waitForTimeout(300);
  }

  async collapsePanel(): Promise<void> {
    await this.click(this.collapseButton);
    await this.page.waitForTimeout(300);
  }

  async maximizePanel(): Promise<void> {
    await this.click(this.maximizeButton);
    await this.page.waitForTimeout(300);
  }

  // ── State verifications ───────────────────────────────────────────────────
  async verifyAskAiButtonVisible(): Promise<void> {
    await this.verifyElementVisible(this.askAiButton);
  }

  async verifyPanelOpen(): Promise<void> {
    await this.verifyElementVisible(this.panel);
  }

  async verifyPanelClosed(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await expect(this.panel).not.toBeVisible();
  }

  // ── Panel content verifications ───────────────────────────────────────────
  async verifyPanelTitle(): Promise<void> {
    await this.verifyElementVisible(this.panelTitle);
    await this.verifyText(this.panelTitle, 'Bipros AI');
  }

  async verifyPanelHeaderButtons(): Promise<void> {
    await this.verifyElementVisible(this.maximizeButton);
    await this.verifyElementVisible(this.collapseButton);
    await this.verifyElementVisible(this.closeButton);
  }

  async verifyEmptyState(): Promise<void> {
    await this.verifyElementVisible(this.emptyStateText);
  }

  async verifyInputArea(): Promise<void> {
    await this.verifyElementVisible(this.attachImageButton);
    await this.verifyElementVisible(this.voiceInputButton);
    await this.verifyElementVisible(this.messageInput);
    await this.verifyElementVisible(this.sendButton);
  }

  // ── Composite ─────────────────────────────────────────────────────────────
  async verifyAllPanelElements(): Promise<void> {
    await this.verifyPanelTitle();
    await this.verifyPanelHeaderButtons();
    await this.verifyEmptyState();
    await this.verifyInputArea();
  }

  // ── Messaging ─────────────────────────────────────────────────────────────
  async typeMessage(message: string): Promise<void> {
    await this.fill(this.messageInput, message);
  }

  async clearMessage(): Promise<void> {
    await this.messageInput.clear();
  }

  async sendMessage(message: string): Promise<void> {
    await this.fill(this.messageInput, message);
    await this.click(this.sendButton);
    await this.page.waitForTimeout(500);
  }

  async verifyMessageInputAcceptsText(message: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await this.fill(this.messageInput, message);
    await expect(this.messageInput).toHaveValue(message);
  }

  async verifySendButtonDisabledWhenEmpty(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await this.messageInput.clear();
    await expect(this.sendButton).toBeDisabled();
  }

  async verifySendButtonEnabledWhenTyped(): Promise<void> {
    const { expect } = await import('@playwright/test');
    await this.fill(this.messageInput, 'test');
    await expect(this.sendButton).toBeEnabled();
    await this.messageInput.clear();
  }

  // ── Suggestion chips ──────────────────────────────────────────────────────

  getSuggestionChip(text: string): Locator {
    return this.messagesArea.locator('button', { hasText: text });
  }

  async verifySuggestions(suggestions: string[]): Promise<void> {
    for (const text of suggestions) {
      await this.verifyElementVisible(this.getSuggestionChip(text));
    }
  }

  async clickSuggestion(text: string): Promise<void> {
    await this.click(this.getSuggestionChip(text));
    await this.page.waitForTimeout(300);
  }

  async verifySuggestionPopulatesInput(text: string): Promise<void> {
    const { expect } = await import('@playwright/test');
    await this.clickSuggestion(text);
    await expect(this.messageInput).toHaveValue(text);
    await this.messageInput.clear();
  }

  // ── AI agent conversation ─────────────────────────────────────────────────

  async sendQuestionAndWaitForResponse(question: string, timeout = 60_000): Promise<void> {
    await this.sendMessage(question);
    await this.waitForAiResponse(timeout);
  }

  async waitForAiResponse(timeout = 60_000): Promise<void> {
    // Try to ride the typing indicator lifecycle first
    try {
      await this.typingIndicator.waitFor({ state: 'visible', timeout: 10_000 });
      await this.typingIndicator.waitFor({ state: 'hidden', timeout });
    } catch {
      // Typing indicator not present; wait directly for an AI message bubble
      await this.aiMessages.last().waitFor({ state: 'visible', timeout });
      await this.page.waitForTimeout(2000);
    }
  }

  async getLastAiResponse(): Promise<string> {
    return (await this.aiMessages.last().textContent()) ?? '';
  }

  async verifyUserMessageInChat(message: string): Promise<void> {
    await this.verifyElementVisible(this.userMessages.filter({ hasText: message }));
  }

  async verifyResponseContains(keywords: string[]): Promise<void> {
    const { expect } = await import('@playwright/test');
    const responseText = await this.getLastAiResponse();
    for (const keyword of keywords) {
      expect(responseText.toLowerCase()).toContain(keyword.toLowerCase());
    }
  }
}
