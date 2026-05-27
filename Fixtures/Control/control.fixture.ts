import { mergeTests } from '@playwright/test';
import { test as reportsTest, expect } from './reports.fixture';
import { test as analyticsTest } from './analytics.fixture';

export const test = mergeTests(
  reportsTest,
  analyticsTest,
);

export { expect };
