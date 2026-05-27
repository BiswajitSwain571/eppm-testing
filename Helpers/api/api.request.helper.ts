import { Page } from '@playwright/test';
import { Logger } from '../logger';

export class ApiRequestHelper {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async get(url: string, options?: Record<string, unknown>): Promise<unknown> {
    try {
      Logger.step(`GET ${url}`);
      const response = await this.page.request.get(url, options);
      return await response.json();
    } catch (error) {
      Logger.error(`GET request failed: ${url}`, error as Error);
      throw error;
    }
  }

  async post(url: string, data?: unknown, options?: Record<string, unknown>): Promise<unknown> {
    try {
      Logger.step(`POST ${url}`);
      const response = await this.page.request.post(url, { data, ...options });
      return await response.json();
    } catch (error) {
      Logger.error(`POST request failed: ${url}`, error as Error);
      throw error;
    }
  }

  async put(url: string, data?: unknown, options?: Record<string, unknown>): Promise<unknown> {
    try {
      Logger.step(`PUT ${url}`);
      const response = await this.page.request.put(url, { data, ...options });
      return await response.json();
    } catch (error) {
      Logger.error(`PUT request failed: ${url}`, error as Error);
      throw error;
    }
  }

  async delete(url: string, options?: Record<string, unknown>): Promise<unknown> {
    try {
      Logger.step(`DELETE ${url}`);
      const response = await this.page.request.delete(url, options);
      return await response.json();
    } catch (error) {
      Logger.error(`DELETE request failed: ${url}`, error as Error);
      throw error;
    }
  }
}
