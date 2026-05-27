export class Logger {
  private static timestamp(): string {
    return new Date().toISOString();
  }

  static info(message: string): void {
    console.log(`[${this.timestamp()}] [INFO] ${message}`);
  }

  static error(message: string, error?: Error): void {
    console.error(`[${this.timestamp()}] [ERROR] ${message}`, error);
  }

  static warn(message: string): void {
    console.warn(`[${this.timestamp()}] [WARN] ${message}`);
  }

  static debug(message: string, data?: unknown): void {
    if (process.env.DEBUG === 'true') {
      console.debug(`[${this.timestamp()}] [DEBUG] ${message}`, data);
    }
  }

  static step(message: string): void {
    console.log(`\n✓ [${this.timestamp()}] [STEP] ${message}`);
  }

  static testStart(testName: string): void {
    console.log(`\n${'='.repeat(60)}`);
    console.log(`[${this.timestamp()}] [TEST START] ${testName}`);
    console.log(`${'='.repeat(60)}`);
  }

  static testEnd(testName: string, status: string): void {
    console.log(`\n[${this.timestamp()}] [TEST END] ${testName} - ${status}`);
    console.log(`${'='.repeat(60)}\n`);
  }
}
