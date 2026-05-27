import * as fs from 'fs';
import * as path from 'path';
import { Logger } from '../logger';

export class TestDataLoader {
  private static readonly DATA_DIR = path.join(__dirname, '../../Test-data');

  static loadData<T>(filePath: string): T {
    try {
      const fullPath = path.join(this.DATA_DIR, `${filePath}.json`);
      if (!fs.existsSync(fullPath)) {
        throw new Error(`Test data file not found: ${fullPath}`);
      }
      const data = JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T;
      Logger.info(`Loaded test data: ${filePath}.json`);
      return data;
    } catch (error) {
      Logger.error(`Failed to load test data: ${filePath}`, error as Error);
      throw error;
    }
  }

  static getLoginData(): unknown {
    return this.loadData('Login/login.data');
  }

  static getDataByKey<T>(filePath: string, key: string): T {
    const data = this.loadData<Record<string, T>>(filePath);
    const value = data[key];
    if (value === undefined) {
      throw new Error(`Key "${key}" not found in ${filePath}.json`);
    }
    return value;
  }
}
