import { expect, APIResponse } from '@playwright/test';
import { Logger } from '../logger';

export class ApiResponseHelper {
  static async assertStatus(response: APIResponse, expected: number): Promise<void> {
    const actual = response.status();
    if (actual !== expected) {
      const body = await response.text();
      const msg = `Expected HTTP ${expected}, got ${actual}. Body: ${body}`;
      Logger.error(msg);
      throw new Error(msg);
    }
    Logger.debug(`✓ Response status: ${actual}`);
  }

  static async assertJsonBody(response: APIResponse): Promise<unknown> {
    const body = await response.json();
    Logger.debug(`Response body: ${JSON.stringify(body)}`);
    return body;
  }

  static assertHasKey(body: Record<string, unknown>, key: string): void {
    expect(key in body, `Expected body to have key "${key}"`).toBe(true);
    Logger.debug(`✓ Body has key: "${key}"`);
  }

  static assertIsArray(body: unknown): asserts body is unknown[] {
    expect(Array.isArray(body), 'Expected body to be an array').toBe(true);
    Logger.debug(`✓ Body is an array`);
  }

  static assertNonEmpty(body: unknown[]): void {
    expect(body.length, 'Expected non-empty array').toBeGreaterThan(0);
    Logger.debug(`✓ Array is non-empty (${body.length} item(s))`);
  }

  static assertFieldEquals(body: Record<string, unknown>, key: string, value: unknown): void {
    expect(body[key]).toBe(value);
    Logger.debug(`✓ "${key}" equals "${String(value)}"`);
  }

  static async assertOk(response: APIResponse): Promise<void> {
    const actual = response.status();
    if (!response.ok()) {
      const body = await response.text();
      const msg = `Expected 2xx status, got ${actual}. Body: ${body}`;
      Logger.error(msg);
      throw new Error(msg);
    }
    Logger.debug(`✓ Response is OK (${actual})`);
  }
}
