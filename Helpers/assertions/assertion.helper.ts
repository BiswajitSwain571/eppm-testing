import { expect, Page, Locator } from '@playwright/test';
import { Logger } from '../logger';

export class AssertionHelper {
  static async assertElementVisible(locator: Locator, message?: string): Promise<void> {
    try {
      await expect(locator).toBeVisible();
      Logger.debug(`✓ Element is visible${message ? `: ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Element visibility assertion failed${message ? `: ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertElementNotVisible(locator: Locator, message?: string): Promise<void> {
    try {
      await expect(locator).not.toBeVisible();
      Logger.debug(`✓ Element is not visible${message ? `: ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Element not visible assertion failed${message ? `: ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertElementContainsText(locator: Locator, text: string, message?: string): Promise<void> {
    try {
      await expect(locator).toContainText(text);
      Logger.debug(`✓ Element contains text: "${text}"${message ? ` - ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Element text assertion failed. Expected: "${text}"${message ? `, ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertPageURL(page: Page, url: string, message?: string): Promise<void> {
    try {
      await expect(page).toHaveURL(url);
      Logger.debug(`✓ Page URL is: ${url}${message ? ` - ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Page URL assertion failed. Expected: ${url}${message ? `, ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertPageTitle(page: Page, title: string, message?: string): Promise<void> {
    try {
      await expect(page).toHaveTitle(title);
      Logger.debug(`✓ Page title is: ${title}${message ? ` - ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Page title assertion failed. Expected: ${title}${message ? `, ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertElementEnabled(locator: Locator, message?: string): Promise<void> {
    try {
      await expect(locator).toBeEnabled();
      Logger.debug(`✓ Element is enabled${message ? `: ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Element enabled assertion failed${message ? `: ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertElementDisabled(locator: Locator, message?: string): Promise<void> {
    try {
      await expect(locator).toBeDisabled();
      Logger.debug(`✓ Element is disabled${message ? `: ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Element disabled assertion failed${message ? `: ${message}` : ''}`, error as Error);
      throw error;
    }
  }

  static async assertElementCount(locator: Locator, count: number, message?: string): Promise<void> {
    try {
      await expect(locator).toHaveCount(count);
      Logger.debug(`✓ Element count is: ${count}${message ? ` - ${message}` : ''}`);
    } catch (error) {
      Logger.error(`Element count assertion failed. Expected: ${count}${message ? `, ${message}` : ''}`, error as Error);
      throw error;
    }
  }
}
