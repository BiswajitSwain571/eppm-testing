import { chromium, Browser, BrowserContext, Page } from 'playwright';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), 'env/.env.local') });

const BASE_URL = (process.env.BASE_URL || 'https://demo.unitysphere.site:4003/v2/').replace(/\/$/, '');
const USERNAME  = 'admin';
const PASSWORD  = 'admin123';

export class BrowserManager {
  private browser!: Browser;
  private context!: BrowserContext;
  public page!: Page;

  constructor(private headless = false) {}

  async launch(): Promise<void> {
    this.browser = await chromium.launch({ headless: this.headless });
    this.context = await this.browser.newContext({ baseURL: BASE_URL });
    this.page    = await this.context.newPage();
  }

  async login(): Promise<void> {
    await this.page.goto(`${BASE_URL}/auth/login`);
    await this.page.waitForLoadState('domcontentloaded');

    await this.page.getByRole('textbox', { name: 'Username or email' }).fill(USERNAME);
    await this.page.waitForTimeout(300);
    await this.page.getByRole('textbox', { name: 'Password' }).fill(PASSWORD);
    await this.page.waitForTimeout(300);
    await this.page.getByRole('button', { name: 'Sign in' }).click();

    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.page.waitForTimeout(1000);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });

    console.log(`  Logged in as ${USERNAME}`);
  }

  async navigateTo(urlPath: string): Promise<string> {
    const fullUrl = `${BASE_URL}${urlPath}`;
    await this.page.goto(fullUrl);
    await this.page.waitForLoadState('domcontentloaded', { timeout: 30000 });
    await this.page.waitForTimeout(1500);
    await this.page.waitForLoadState('networkidle', { timeout: 30000 });
    await this.page.waitForTimeout(1000);
    return this.page.url();
  }

  async close(): Promise<void> {
    await this.browser.close();
  }
}
