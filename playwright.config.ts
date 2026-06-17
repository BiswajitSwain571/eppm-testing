import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

const environment = process.env.ENVIRONMENT || 'local';
dotenv.config({ path: path.resolve(__dirname, `env/.env.${environment}`) });

const chrome = { ...devices['Desktop Chrome'] };

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL: process.env.BASE_URL || 'https://demo.unitysphere.site:4003/v2/',
    headless: process.env.HEADLESS !== 'false',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'off',
  },

  projects: [
    // ── Login ────────────────────────────────────────────────────────────────
    {
      name: 'login',
      testMatch: 'tests/Login/**/*.spec.ts',
      use: chrome,
    },

    // ── Admin ────────────────────────────────────────────────────────────────
    {
      name: 'admin',
      testMatch: 'tests/Admin/**/*.spec.ts',
      use: chrome,
    },

    // ── Plan (programme-level pages: dashboard, portfolios, EPS, OBS, tasks) ─
    {
      name: 'plan',
      testMatch: 'tests/Plan/**/*.spec.ts',
      use: chrome,
    },

    // ── Projects (individual project tab specs) ───────────────────────────────
    {
      name: 'projects',
      testMatch: 'tests/Projects/**/*.spec.ts',
      use: chrome,
    },

    // ── Execute ──────────────────────────────────────────────────────────────
    {
      name: 'execute',
      testMatch: 'tests/Execute/**/*.spec.ts',
      use: chrome,
    },

    // ── Resources ────────────────────────────────────────────────────────────
    {
      name: 'resources',
      testMatch: 'tests/Resources/**/*.spec.ts',
      use: chrome,
    },

    // ── Master Data ──────────────────────────────────────────────────────────
    {
      name: 'master-data',
      testMatch: 'tests/MasterData/**/*.spec.ts',
      use: chrome,
    },

    // ── Control (Reports & Analytics) ───────────────────────────────────────
    {
      name: 'control',
      testMatch: 'tests/Control/**/*.spec.ts',
      use: chrome,
    },

    // ── Navigation ───────────────────────────────────────────────────────────
    {
      name: 'navigation',
      testMatch: 'tests/Navigation/**/*.spec.ts',
      use: chrome,
    },

    // ── Shared ───────────────────────────────────────────────────────────────
    {
      name: 'shared',
      testMatch: 'tests/Shared/**/*.spec.ts',
      use: chrome,
    },

    // ── TC — Integration & cross-tab tests ───────────────────────────────────
    {
      name: 'tc',
      testMatch: 'tests/TC/**/*.spec.ts',
      use: chrome,
    },

    // ── API — REST API tests (no browser required) ────────────────────────────
    {
      name: 'api',
      testMatch: 'tests/API/**/*.spec.ts',
      use: {
        baseURL: process.env.API_URL || 'https://demo.unitysphere.site:4003/api',
      },
    },
  ],
});