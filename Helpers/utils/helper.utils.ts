import { Logger } from '../logger';

export class HelperUtils {
  static async wait(milliseconds: number): Promise<void> {
    Logger.debug(`Waiting for ${milliseconds}ms`);
    return new Promise(resolve => setTimeout(resolve, milliseconds));
  }

  static generateRandomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static generateRandomEmail(): string {
    return `test${this.generateRandomString(8)}@example.com`;
  }

  static generateRandomNumber(min: number = 1, max: number = 1000): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static getCurrentTimestamp(): string {
    return new Date().toISOString();
  }

  static formatDate(date: Date, format: string = 'YYYY-MM-DD'): string {
    const pad = (num: number) => String(num).padStart(2, '0');
    return format
      .replace('YYYY', String(date.getFullYear()))
      .replace('MM', pad(date.getMonth() + 1))
      .replace('DD', pad(date.getDate()));
  }

  static async retry<T>(fn: () => Promise<T>, retries: number = 3, delay: number = 1000): Promise<T> {
    for (let i = 0; i < retries; i++) {
      try {
        Logger.debug(`Attempt ${i + 1} of ${retries}`);
        return await fn();
      } catch (error) {
        if (i === retries - 1) throw error;
        Logger.warn(`Attempt ${i + 1} failed, retrying in ${delay}ms...`);
        await this.wait(delay);
      }
    }
    throw new Error('Retry failed');
  }

  static parseJSON<T>(json: string, defaultValue?: T): T | null {
    try {
      return JSON.parse(json);
    } catch (error) {
      Logger.error(`Failed to parse JSON: ${json}`, error as Error);
      return defaultValue ?? null;
    }
  }
}
